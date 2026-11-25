import "@testing-library/jest-dom/vitest";
import "fake-indexeddb/auto";
import { beforeEach, vi } from "vitest";
if(!Blob.prototype.arrayBuffer)Blob.prototype.arrayBuffer=function(){return new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result as ArrayBuffer);r.onerror=()=>no(r.error);r.readAsArrayBuffer(this)})};
beforeEach(() => {
  Object.defineProperty(globalThis, "indexedDB", { configurable: true, value: new IDBFactory() });
  Object.defineProperty(URL, "createObjectURL", { configurable: true, value: vi.fn(() => "blob:parthound-test") });
  Object.defineProperty(URL, "revokeObjectURL", { configurable: true, value: vi.fn() });
  Object.defineProperty(globalThis, "createImageBitmap", {
    configurable: true,
    value: vi.fn(async () => ({ width: 1, height: 1, close: vi.fn() }))
  });
});
