const cp1250HighMap: Record<number, string> = {
  0x89: "£",
};

export const decodeCP1250 = (bytes: Uint8Array): string => {
  let result = "";
  const textDecoder = new TextDecoder("CP1250");

  for (let i = 0; i < bytes.length; i++) {
    const byte = bytes[i];
    result += cp1250HighMap[byte] ?? textDecoder.decode(bytes.slice(i, i + 1));
  }

  return result;
};
