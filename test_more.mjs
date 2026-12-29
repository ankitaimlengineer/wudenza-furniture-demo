import fs from "fs";

const candidates = [
  // Wardrobe / closet / bedroom storage
  "1528735587090-405f6824634d",
  "1506905925346-21bda4d32df4",
  "1513519245068-7e877325f6c4",
  "1564634802684-7c183710b05f",
  "1518393945108-bf429f09449e",
  "1544161515-4ab6ce6db844",
  "1519230915268-e4164c6e2e6c",
  "1534438327275-1463adb470e6",
  // Office desk / workspace
  "1519855936125-691191b0342d",
  "1541888946425-d81bb19949f6",
  "1504168367013-920d88e9e8e5",
  "1513519245068-7e877325f6c4",
  "1553996176-fb6ab79ab980",
  "1560014074-5f54d891f3a6",
];

async function check(id) {
  try {
    const url = `https://images.unsplash.com/photo-${id}?w=900&q=80&fit=crop`;
    const res = await fetch(url, { method: "HEAD", redirect: "follow" });
    const ct = res.headers.get("content-type") || "";
    return { id, status: res.status, ct, ok: res.status === 200 && ct.startsWith("image/") };
  } catch (e) {
    return { id, status: "ERROR", ct: "", ok: false };
  }
}

async function main() {
  for (const id of candidates) {
    const r = await check(id);
    console.log(`${r.ok ? "PASS" : "FAIL"} ${r.status} ${r.ct.padEnd(20)} ${r.id}`);
  }
}

main();
