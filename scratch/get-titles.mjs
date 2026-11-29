import { chromium } from 'playwright';

const candidateIds = [
  "yHYvqpHJ7bM", "dYtXm0Ygfak", "M0266WMOrUY", "v7oZ1ebvIqk", "fmWOGFcDfkk",
  "8JOUSZNbWX8", "00rsw6-Pxcc", "a5JsHDoNwbQ", "3HD_Z0-YIQw", "hcRgmv2EC2I",
  "POTxL0Pmf98", "cfQF50Hq6dY", "zTXaod51mEo", "nwvBoVAavOg", "6ze8zZMwDVU",
  "asCaT4eXxus", "A8bAWRG22wk", "C5TK5rap2jM", "PzT6bEONEe8", "D2q1cXWZ120",
  "UD1ciYSO-EI", "hRmYfgd_LtU", "9zFruWfVYJo", "gOq9DGPLrVs", "hseRF0WHduo",
  "Meki18NOW6I", "fEZ7z7mOHZM", "EIsyZuAQcDc", "s8i21fLFNmg", "Rr7frsqEtn0",
  "A90XkNbGxAE", "tp22DvmFb44", "DdJ5RqbgkqY", "Ew7dYA34a0U", "i5BPuHDuxo0",
  "k3KQkt7U0iM", "9b2bfcQYPkg", "WhQ5gLJRUAs", "T08Z8dlDys0", "v76kRVSyw7w",
  "TSt4pY_QNI4", "wwVjlgZ_IDw", "aH1QoetygFs", "acivbWqv68M", "_RRs3bDqBj4"
];

(async () => {
  const verified = [];
  
  for (const id of candidateIds) {
    try {
      const res = await fetch(`https://www.youtube.com/oembed?url=https://www.youtube.com/shorts/${id}&format=json`);
      if (res.ok) {
        const data = await res.json();
        const title = data.title || '';
        const author = data.author_name || '';
        console.log(`[${id}] ${title} (${author})`);
        verified.push({
          id,
          title,
          author,
          thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
          shortsUrl: `https://www.youtube.com/shorts/${id}`
        });
      }
    } catch (e) {
      // skip
    }
  }

  console.log('--- ALL TITLES FETCHED ---');
  console.log(JSON.stringify(verified, null, 2));
})();
