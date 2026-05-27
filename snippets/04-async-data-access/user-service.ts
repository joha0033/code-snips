const cache = new Map<string, unknown>();

const store = {
  async get(id: string) {
    await new Promise((r) => setTimeout(r, 20));
    return id.endsWith("missing") ? null : { id, name: `User ${id}` };
  },
};

export async function getProfiles(ids: string[]) {
  const results = [];

  for (const id of ids) {
    const hit = cache.get(id);
    if (hit) {
      results.push(hit);
      continue;
    }

    try {
      const profile = await store.get(id);
      if (!profile) continue;
      results.push(profile);
      cache.set(id, profile);
    } catch {
      return [];
    }
  }

  return results;
}
