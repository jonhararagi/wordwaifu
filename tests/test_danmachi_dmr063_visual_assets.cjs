const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const sourcePath = path.join(root, "lore", "danmachi", "volumes", "main", "Volumen [02] • DanMachi.md");
const expectedBlobSha = "9b884520a3b5aa30d25b8b2dfc8721d54b52464e";
const sourceBytes = fs.readFileSync(sourcePath);
const gitBlobHeader = Buffer.from("blob " + sourceBytes.length + "\0", "utf8");
const actualBlobSha = crypto.createHash("sha1").update(Buffer.concat([gitBlobHeader, sourceBytes])).digest("hex");

assert.equal(actualBlobSha, expectedBlobSha, "The private Markdown source blob must remain unchanged.");
const sourceLines = sourceBytes.toString("utf8").split(/\r?\n/);
assert.equal(sourceLines.length, 8862, "The source line count is part of the verified checkpoint.");

const assets = [
  { line: 8841, width: 800, height: 1200, bytes: 369273 },
  { line: 8843, width: 800, height: 1200, bytes: 162064 },
  { line: 8845, width: 976, height: 1268, bytes: 233058 },
];

function jpegDimensions(data, line) {
  assert.equal(data.readUInt16BE(0), 0xffd8, "Line " + line + ": JPEG SOI marker missing.");
  assert.equal(data.readUInt16BE(data.length - 2), 0xffd9, "Line " + line + ": JPEG EOI marker missing.");

  const startOfFrameMarkers = new Set([0xc0, 0xc1, 0xc2, 0xc3, 0xc5, 0xc6, 0xc7, 0xc9, 0xca, 0xcb, 0xcd, 0xce, 0xcf]);
  let offset = 2;

  while (offset < data.length - 4) {
    assert.equal(data[offset], 0xff, "Line " + line + ": malformed JPEG segment marker at byte " + offset + ".");
    while (data[offset] === 0xff) offset += 1;
    const marker = data[offset];
    offset += 1;

    if (marker === 0xd9 || marker === 0xda) break;
    if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) continue;

    assert.ok(offset + 2 <= data.length, "Line " + line + ": truncated JPEG segment length.");
    const segmentLength = data.readUInt16BE(offset);
    assert.ok(segmentLength >= 2 && offset + segmentLength <= data.length, "Line " + line + ": invalid JPEG segment size.");

    if (startOfFrameMarkers.has(marker)) {
      return {
        width: data.readUInt16BE(offset + 5),
        height: data.readUInt16BE(offset + 3),
      };
    }
    offset += segmentLength;
  }

  assert.fail("Line " + line + ": no valid JPEG start-of-frame marker found.");
}

const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "wordwaifu-dmr063-visual-"));
try {
  for (const asset of assets) {
    const lineText = sourceLines[asset.line - 1];
    const match = lineText.match(/^!\[\]\(data:image\/jpeg;base64,([A-Za-z0-9+/=]+)\)$/);
    assert.ok(match, "Line " + asset.line + ": expected one complete embedded JPEG data URI.");

    const encoded = match[1];
    assert.equal(encoded.length % 4, 0, "Line " + asset.line + ": Base64 length must be divisible by four.");
    const bytes = Buffer.from(encoded, "base64");
    assert.equal(bytes.toString("base64"), encoded, "Line " + asset.line + ": Base64 must round-trip canonically.");
    assert.equal(bytes.length, asset.bytes, "Line " + asset.line + ": decoded byte count changed.");

    const savedPath = path.join(tempDir, "line-" + asset.line + ".jpg");
    fs.writeFileSync(savedPath, bytes);
    const reloaded = fs.readFileSync(savedPath);
    assert.deepEqual(reloaded, bytes, "Line " + asset.line + ": temporary JPEG readback differs.");
    assert.deepEqual(jpegDimensions(reloaded, asset.line), { width: asset.width, height: asset.height },
      "Line " + asset.line + ": image dimensions changed.");
  }
} finally {
  fs.rmSync(tempDir, { recursive: true, force: true });
}

console.log("PASS: DMR-063 source blob is unchanged and all three embedded JPEGs are complete, valid and dimensionally stable.");
