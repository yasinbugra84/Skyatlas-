// A player's SkyBlock profiles from Hypixel: only what the viewer shows, and of the asked player alone, not of the co-op's others.

const URL = "https://api.hypixel.net/v2/skyblock/profiles?uuid=";
const KEEP_MILLIS = 5 * 60 * 1000;
const KEEP_MOST = 60;
/** The parts of a member that the viewer shows. */
export const PARTS = [
  "accessory_bag_storage", "attributes", "bestiary", "collection", "currencies", "dungeons", "fairy_soul", "foraging", "inventory",
  "jacobs_contest", "leveling", "mining_core", "nether_island_player_data", "pets_data", "player_data", "profile", "rift", "shared_inventory",
  "skill_tree", "slayer", "trophy_fish",
];

/** Kept while this instance lives: uuid -> { at, answer }; an answer still coming is waited for by all who ask. */
const kept = new Map();
/** Hypixel is not asked before this, after it said that there were too many requests. */
let quietUntil = 0;

export class Busy extends Error {
  constructor(seconds) {
    super("busy");
    this.seconds = seconds;
  }
}

export async function profiles(uuid, now = Date.now()) {
  const before = kept.get(uuid);

  if (before && now - before.at < KEEP_MILLIS) {
    return before.answer;
  }

  if (now < quietUntil) {
    throw new Busy(Math.ceil((quietUntil - now) / 1000));
  }

  const coming = ask(uuid, now);
  kept.delete(uuid);
  kept.set(uuid, { at: now, answer: coming });

  if (kept.size > KEEP_MOST) {
    kept.delete(kept.keys().next().value);
  }

  // One that failed is asked for again the next time.
  coming.catch(() => kept.get(uuid)?.answer === coming && kept.delete(uuid));
  return coming;
}

async function ask(uuid, now) {
  const got = await fetch(URL + uuid, { headers: { "API-Key": process.env.HYPIXEL_API_KEY }, signal: AbortSignal.timeout(15000) });

  if (got.status === 429) {
    const seconds = Math.min(Math.max(Number(got.headers.get("ratelimit-reset")) || 60, 1), 300);
    quietUntil = now + seconds * 1000;
    throw new Busy(seconds);
  }

  if (!got.ok) {
    throw new Error("Hypixel answered " + got.status);
  }

  return { at: now, profiles: ((await got.json()).profiles ?? []).map((profile) => trimmed(profile, uuid)).filter(Boolean) };
}

/** One profile with the asked member's shown parts; null when the player is not in it any more. */
export function trimmed(profile, uuid) {
  const member = profile.members?.[uuid];

  if (!member || member.profile?.deletion_notice) {
    return null;
  }

  return {
    id: profile.profile_id,
    name: profile.cute_name,
    mode: profile.game_mode ?? "normal",
    selected: profile.selected === true,
    members: Object.keys(profile.members).length,
    bank: profile.banking?.balance ?? null,
    member: Object.fromEntries(PARTS.filter((part) => part in member).map((part) => [part, member[part]])),
  };
}

/** The list of all, and the wanted one (the selected one without a wish) in full: what goes over the wire stays small. */
export function shown(all, wanted) {
  const list = all.profiles;
  const one = list.find((profile) => profile.id === wanted) ?? list.find((profile) => profile.selected) ?? list[0] ?? null;
  return { at: all.at, list: list.map(({ id, name, mode, selected }) => ({ id, name, mode, selected })), profile: one };
}
