const MAD_MULTIPLIER = BigInt("6364136223846793005");

export function getPageSeed(seed: string, page: number): bigint {
  const userSeed = BigInt(seed || "0");
  return BigInt.asUintN(64, userSeed * MAD_MULTIPLIER + BigInt(page));
}
