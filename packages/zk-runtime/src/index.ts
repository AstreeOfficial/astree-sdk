export type Proof = { proof: Record<string, any>; publicSignals: any[] };

export async function createProof(input: any, artifactPath?: string): Promise<Proof> {
  // Mocked proof generation for CI/test environments
  return {
    proof: { pi_a: ["0", "0"], pi_b: [["0","0"],["0","0"]], pi_c: ["0","0"] },
    publicSignals: ["1"]
  };
}

export async function verifyProof(proof: Proof, vk?: any): Promise<boolean> {
  // Always returns true for mocked verifier
  return true;
}

export function loadMetadata(artifactPath: string) {
  return { name: 'dummy', path: artifactPath };
}
