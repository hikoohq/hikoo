import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

import {
  APP_CATALOG,
  GITHUB_LATEST_API_URL,
  GITHUB_RELEASES_URL,
  PLATFORM_SLOTS,
  detectPlatform,
  formatBytes,
  formatPublishedDate,
  isSafeHttpsUrl,
  loadReleaseData,
  matchArtifactsForSlot,
  normalizeReleaseManifest,
  parseGitHubRelease,
  truncateHashMiddle,
} from '../assets/scripts/release-core.js';
import { SITE_ROOT, runSiteChecks } from '../scripts/check-site.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const VALID_SHA = 'a'.repeat(64);
const VALID_SHA_2 = '0123456789abcdef'.repeat(4);

test('committed releases-latest.json adheres to frozen schemaVersion 1 contract (empty or populated)', () => {
  const raw = JSON.parse(fs.readFileSync(path.join(SITE_ROOT, 'releases-latest.json'), 'utf8'));
  assert.equal(raw.schemaVersion, 1);
  assert.equal(raw.channel, 'stable');

  const normalized = normalizeReleaseManifest(raw);
  for (const app of APP_CATALOG) {
    assert.ok(normalized.apps[app.id], `missing app ${app.id}`);
  }

  if (raw.version === null) {
    assert.equal(raw.releaseUrl, GITHUB_RELEASES_URL);
    assert.equal(normalized.hasArtifacts, false);
    assert.equal(normalized.totalArtifacts, 0);
    for (const app of APP_CATALOG) {
      assert.deepEqual(normalized.apps[app.id].artifacts, []);
    }
  } else {
    assert.equal(typeof raw.version, 'string');
    assert.equal(raw.tag, `v${raw.version}`);
    assert.equal(raw.releaseUrl, `${GITHUB_RELEASES_URL}/tag/${encodeURIComponent(raw.tag)}`);
    assert.equal(normalized.hasArtifacts, true);
    assert.ok(normalized.totalArtifacts >= APP_CATALOG.length);
    for (const app of APP_CATALOG) {
      assert.ok(normalized.apps[app.id].artifacts.length > 0, `expected populated artifacts for ${app.id}`);
      for (const art of normalized.apps[app.id].artifacts) {
        assert.match(art.sha256, /^[0-9a-f]{64}$/);
        assert.ok(isSafeHttpsUrl(art.url), `unsafe artifact url for ${app.id}: ${art.url}`);
      }
    }
  }
});

test('normalizeReleaseManifest parses full 6-app populated contract and drops unsafe URLs', () => {
  const populated = {
    schemaVersion: 1,
    version: '0.4.2',
    tag: 'v0.4.2',
    channel: 'stable',
    publishedAt: '2026-12-14T00:00:00Z',
    releaseUrl: 'https://github.com/hikoohq/hikoo/releases/tag/v0.4.2',
    notes: '## Highlights\n- Unified six-app release',
    apps: {
      'desktop-main': {
        name: 'Hikoo',
        version: '0.4.2',
        artifacts: [
          {
            os: 'macos',
            arch: 'arm64',
            format: 'dmg',
            filename: 'Hikoo-0.4.2-macos-arm64.dmg',
            url: 'https://github.com/hikoohq/hikoo/releases/download/v0.4.2/Hikoo-0.4.2-macos-arm64.dmg',
            sha256: VALID_SHA,
            sizeBytes: 91234567,
          },
          {
            os: 'macos',
            arch: 'x64',
            format: 'dmg',
            filename: 'Hikoo-0.4.2-macos-x64.dmg',
            url: 'https://github.com/hikoohq/hikoo/releases/download/v0.4.2/Hikoo-0.4.2-macos-x64.dmg',
            sha256: VALID_SHA_2,
            sizeBytes: 94123456,
          },
          {
            os: 'windows',
            arch: 'x64',
            format: 'exe',
            filename: 'Hikoo-0.4.2-win-x64-setup.exe',
            url: 'https://github.com/hikoohq/hikoo/releases/download/v0.4.2/Hikoo-0.4.2-win-x64-setup.exe',
            sha256: VALID_SHA,
            sizeBytes: 85123456,
          },
          {
            os: 'linux',
            arch: 'x64',
            format: 'deb',
            filename: 'hikoo_0.4.2_amd64.deb',
            url: 'https://github.com/hikoohq/hikoo/releases/download/v0.4.2/hikoo_0.4.2_amd64.deb',
            sha256: VALID_SHA,
            sizeBytes: 79123456,
          },
          {
            os: 'linux',
            arch: 'x64',
            format: 'tar.gz',
            filename: 'hikoo-0.4.2-linux-x64.tar.gz',
            url: 'https://github.com/hikoohq/hikoo/releases/download/v0.4.2/hikoo-0.4.2-linux-x64.tar.gz',
            sha256: VALID_SHA_2,
            sizeBytes: 76123456,
          },
          {
            os: 'windows',
            arch: 'x64',
            format: 'exe',
            filename: 'bad.exe',
            url: 'javascript:alert(1)',
            sha256: VALID_SHA,
            sizeBytes: 100,
          },
        ],
      },
      'sub-gateway': {
        name: 'Gate of AI',
        version: '0.3.34',
        artifacts: [
          {
            os: 'macos',
            arch: 'arm64',
            format: 'dmg',
            filename: 'Gate-of-AI-0.3.34-arm64.dmg',
            url: 'https://github.com/hikoohq/hikoo/releases/download/v0.4.2/Gate-of-AI-0.3.34-arm64.dmg',
            sha256: VALID_SHA,
            sizeBytes: 51200000,
          },
        ],
      },
      'sub-skill-mcp': { name: 'Hand of AI', version: '0.3.33', artifacts: [] },
      'sub-identity': { name: 'Path of AI', version: '0.3.43', artifacts: [] },
      'sub-workspace': { name: 'Library of AI', version: '0.3.23', artifacts: [] },
      'sub-session': { name: 'Echoes of AI', version: '0.3.23', artifacts: [] },
    },
  };

  const manifest = normalizeReleaseManifest(populated);
  assert.equal(manifest.hasArtifacts, true);
  assert.equal(manifest.version, '0.4.2');
  assert.equal(manifest.tag, 'v0.4.2');
  assert.equal(manifest.apps['desktop-main'].artifacts.length, 5); // unsafe javascript: dropped
  assert.equal(manifest.apps['sub-gateway'].artifacts.length, 1);

  const linuxSlot = PLATFORM_SLOTS.find((s) => s.id === 'linux-x64');
  const linuxArtifacts = matchArtifactsForSlot(manifest.apps['desktop-main'].artifacts, linuxSlot);
  assert.deepEqual(linuxArtifacts.map((a) => a.format), ['deb', 'tar.gz']);
});

function splitReleaseFixture() {
  const version = '0.1.2';
  const tag = `v${version}`;
  const layout = [
    ['macos', 'arm64', 'dmg', 'darwin-arm64.dmg'],
    ['macos', 'arm64', 'zip', 'darwin-arm64.zip'],
    ['macos', 'x64', 'dmg', 'darwin-x64.dmg'],
    ['macos', 'x64', 'zip', 'darwin-x64.zip'],
    ['windows', 'x64', 'exe', 'win32-x64-setup.exe'],
    ['linux', 'x64', 'deb', 'linux-x64.deb'],
    ['linux', 'x64', 'tar.gz', 'linux-x64-installer.tar.gz'],
  ];
  const repos = ['hikoo', 'gate-of-ai', 'hand-of-ai', 'path-of-ai', 'library-of-ai', 'echoes-of-ai'];
  const apps = Object.fromEntries(APP_CATALOG.map(({ id, contractName }, index) => [id, {
    name: contractName,
    version,
    artifacts: layout.map(([os, arch, format, suffix]) => {
      const filename = `${contractName.replaceAll(' ', '-')}-${suffix}`;
      return {
        os, arch, format, filename,
        url: `https://github.com/hikoohq/${repos[index]}/releases/download/${tag}/${filename}`,
        sha256: VALID_SHA, sizeBytes: 100,
      };
    }),
  }]));
  return {
    schemaVersion: 1, version, tag, channel: 'stable',
    publishedAt: '2026-12-19T00:00:00Z',
    releaseUrl: `${GITHUB_RELEASES_URL}/tag/${tag}`,
    apps,
  };
}

test('normalizeReleaseManifest retains all split v0.1.2 installer URLs across four platforms', () => {
  const raw = splitReleaseFixture();
  const expectedApps = structuredClone(raw.apps);
  raw.apps['sub-gateway'].artifacts.push({
    ...expectedApps['sub-gateway'].artifacts[0],
    filename: 'unsafe.dmg',
    url: 'javascript:alert(1)',
  });

  const manifest = normalizeReleaseManifest(raw);
  assert.equal(manifest.schemaVersion, 1);
  assert.equal(manifest.tag, raw.tag);
  assert.equal(manifest.releaseUrl, raw.releaseUrl);
  assert.equal(manifest.totalArtifacts, 42);
  for (const { id } of APP_CATALOG) {
    const { artifacts } = manifest.apps[id];
    assert.deepEqual(artifacts, expectedApps[id].artifacts);
    assert.deepEqual(PLATFORM_SLOTS.map((slot) => matchArtifactsForSlot(artifacts, slot).map(({ format }) => format)),
      [['dmg', 'zip'], ['dmg', 'zip'], ['exe'], ['deb', 'tar.gz']]);
  }
});

test('parseGitHubRelease classifies all 6 apps, architectures, digests, and skips non-installers', () => {
  const ghPayload = {
    tag_name: 'v0.4.2',
    html_url: 'https://github.com/hikoohq/hikoo/releases/tag/v0.4.2',
    published_at: '2026-12-14T08:00:00Z',
    prerelease: false,
    body: '### Added\n- Six desktop apps',
    assets: [
      {
        name: 'Hikoo-0.4.2-macos-arm64.dmg',
        browser_download_url: 'https://github.com/hikoohq/hikoo/releases/download/v0.4.2/Hikoo-0.4.2-macos-arm64.dmg',
        size: 88000000,
        digest: `sha256:${VALID_SHA}`,
      },
      {
        name: 'gate-of-ai-0.3.34-win-x64-setup.exe',
        browser_download_url: 'https://github.com/hikoohq/hikoo/releases/download/v0.4.2/gate-of-ai-0.3.34-win-x64-setup.exe',
        size: 62000000,
        digest: `sha256:${VALID_SHA_2}`,
      },
      {
        name: 'hand-of-ai-0.3.33-linux-x64.deb',
        browser_download_url: 'https://github.com/hikoohq/hikoo/releases/download/v0.4.2/hand-of-ai-0.3.33-linux-x64.deb',
        size: 58000000,
      },
      {
        name: 'path-of-ai-0.3.43-macos-x64.dmg',
        browser_download_url: 'https://github.com/hikoohq/hikoo/releases/download/v0.4.2/path-of-ai-0.3.43-macos-x64.dmg',
        size: 61000000,
      },
      {
        name: 'library-of-ai-0.3.23-linux-x64.tar.gz',
        browser_download_url: 'https://github.com/hikoohq/hikoo/releases/download/v0.4.2/library-of-ai-0.3.23-linux-x64.tar.gz',
        size: 54000000,
      },
      {
        name: 'echoes-of-ai-0.3.23-macos-arm64.dmg',
        browser_download_url: 'https://github.com/hikoohq/hikoo/releases/download/v0.4.2/echoes-of-ai-0.3.23-macos-arm64.dmg',
        size: 55000000,
      },
      {
        name: 'SHA256SUMS.txt',
        browser_download_url: 'https://github.com/hikoohq/hikoo/releases/download/v0.4.2/SHA256SUMS.txt',
        size: 1024,
      },
    ],
  };

  const manifest = parseGitHubRelease(ghPayload);
  assert.equal(manifest.hasArtifacts, true);
  assert.equal(manifest.totalArtifacts, 6);
  assert.equal(manifest.apps['desktop-main'].artifacts[0].sha256, VALID_SHA);
  assert.equal(manifest.apps['sub-gateway'].artifacts[0].os, 'windows');
  assert.equal(manifest.apps['sub-skill-mcp'].artifacts[0].format, 'deb');
  assert.equal(manifest.apps['sub-identity'].artifacts[0].arch, 'x64');
  assert.equal(manifest.apps['sub-workspace'].artifacts[0].format, 'tar.gz');
  assert.equal(manifest.apps['sub-session'].artifacts[0].arch, 'arm64');
});

test('loadReleaseData prefers static manifest when populated, falls back to GitHub API when static fails, and degrades gracefully offline', async () => {
  // Case 1: static manifest has artifacts -> zero GitHub calls
  let calls = [];
  const staticReadyRes = await loadReleaseData({
    manifestUrl: '/releases-latest.json',
    fetchImpl: async (url) => {
      calls.push(url);
      return {
        ok: true,
        status: 200,
        json: async () => ({
          schemaVersion: 1,
          version: '0.4.2',
          apps: {
            'desktop-main': {
              name: 'Hikoo',
              version: '0.4.2',
              artifacts: [{
                os: 'macos',
                arch: 'arm64',
                format: 'dmg',
                filename: 'Hikoo.dmg',
                url: 'https://github.com/hikoohq/hikoo/releases/download/v0.4.2/Hikoo.dmg',
                sha256: VALID_SHA,
                sizeBytes: 1024,
              }],
            },
          },
        }),
      };
    },
  });
  assert.equal(staticReadyRes.source, 'static');
  assert.equal(staticReadyRes.status, 'ready');
  assert.equal(calls.length, 1);

  // Case 2: static manifest 404 -> falls back to GitHub API automatically
  calls = [];
  const ghFallbackRes = await loadReleaseData({
    manifestUrl: '/releases-latest.json',
    githubApiUrl: 'https://api.github.com/repos/hikoohq/hikoo/releases/latest',
    fetchImpl: async (url) => {
      calls.push(url);
      if (url.includes('releases-latest.json')) {
        return { ok: false, status: 404, json: async () => ({}) };
      }
      return {
        ok: true,
        status: 200,
        json: async () => ({
          tag_name: 'v0.5.0',
          html_url: 'https://github.com/hikoohq/hikoo/releases/tag/v0.5.0',
          published_at: '2026-12-15T00:00:00Z',
          assets: [{
            name: 'Hikoo-0.5.0-macos-arm64.dmg',
            browser_download_url: 'https://github.com/hikoohq/hikoo/releases/download/v0.5.0/Hikoo-0.5.0-macos-arm64.dmg',
            size: 50000000,
            digest: `sha256:${VALID_SHA}`,
          }],
        }),
      };
    },
  });
  assert.equal(ghFallbackRes.source, 'github-api');
  assert.equal(ghFallbackRes.status, 'ready');
  assert.equal(ghFallbackRes.manifest.version, '0.5.0');
  assert.equal(calls.length, 2);

  // Case 3: offline network error -> never throws, degrades gracefully
  const offlineRes = await loadReleaseData({
    manifestUrl: '/releases-latest.json',
    fetchImpl: async () => {
      throw new Error('ECONNREFUSED');
    },
  });
  assert.equal(offlineRes.status, 'unavailable');
  assert.equal(offlineRes.fallbackReason, 'network_error');
  assert.equal(offlineRes.manifest.releaseUrl, GITHUB_RELEASES_URL);
});

function mainAppReleaseFixture(baseline, tag = baseline.tag) {
  return {
    tag_name: tag,
    html_url: `${GITHUB_RELEASES_URL}/tag/${tag}`,
    assets: baseline.apps['desktop-main'].artifacts.map(({ filename, sizeBytes }) => ({
      name: filename,
      browser_download_url: `${GITHUB_RELEASES_URL}/download/${tag}/${filename}`,
      size: sizeBytes + 1,
      digest: `sha256:${VALID_SHA_2}`,
    })),
  };
}

function loadManualRefresh(baseline, fetchGitHub) {
  const manifestUrl = '/releases-latest.json';
  return loadReleaseData({
    manifestUrl,
    forceGitHub: true,
    fetchImpl: async (url) => {
      if (url === manifestUrl) return Response.json(baseline);
      assert.equal(url, GITHUB_LATEST_API_URL);
      return fetchGitHub();
    },
  });
}

test('manual refresh uses the GitHub main app and fills five empty apps from the same version', async () => {
  const baseline = splitReleaseFixture();
  const apiRelease = mainAppReleaseFixture(baseline);
  const result = await loadManualRefresh(baseline, () => Response.json(apiRelease));
  assert.equal(result.source, 'github-api');
  assert.equal(result.status, 'ready');
  assert.equal(result.manifest.totalArtifacts, 42);
  assert.equal(result.manifest.hasArtifacts, true);
  const apiMain = parseGitHubRelease(apiRelease).apps['desktop-main'];
  assert.equal(apiMain.artifacts.length, 7);
  assert.deepEqual(result.manifest.apps['desktop-main'], apiMain);
  for (const { id } of APP_CATALOG.filter(({ primary }) => !primary)) {
    assert.equal(result.manifest.apps[id].version, baseline.apps[id].version);
    assert.deepEqual(result.manifest.apps[id].artifacts, baseline.apps[id].artifacts);
  }
});

test('manual refresh retains all 42 static artifacts if GitHub fails', async () => {
  const baseline = splitReleaseFixture();
  for (const fetchGitHub of [
    () => { throw new Error('ECONNREFUSED'); },
    () => new Response(null, { status: 503 }),
  ]) {
    const result = await loadManualRefresh(baseline, fetchGitHub);
    assert.equal(result.source, 'static');
    assert.equal(result.fallbackAttempted, true);
    assert.equal(result.manifest.totalArtifacts, 42);
    assert.equal(result.manifest.hasArtifacts, true);
  }
});

test('manual refresh keeps GitHub assets together when the static version differs', async () => {
  const baseline = splitReleaseFixture();
  const apiRelease = mainAppReleaseFixture(baseline, 'v0.1.3');
  const result = await loadManualRefresh(baseline, () => Response.json(apiRelease));
  assert.equal(result.source, 'github-api');
  assert.equal(result.status, 'ready');
  assert.equal(result.manifest.version, '0.1.3');
  assert.equal(result.manifest.totalArtifacts, 7);
  assert.deepEqual(result.manifest, parseGitHubRelease(apiRelease));
});

test('detectPlatform accurately recommends macOS arm64/x64, Windows x64, Linux x64, and handles mobile', () => {
  assert.equal(
    detectPlatform({ userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)' }).slotId,
    'macos-arm64',
  );
  assert.equal(
    detectPlatform({
      userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)',
      userAgentData: { platform: 'macOS', architecture: 'x86' },
    }).slotId,
    'macos-x64',
  );
  assert.equal(
    detectPlatform({ userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' }).slotId,
    'windows-x64',
  );
  assert.equal(
    detectPlatform({ userAgent: 'Mozilla/5.0 (X11; Linux x86_64)' }).slotId,
    'linux-x64',
  );
  const mobile = detectPlatform({ userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)' });
  assert.equal(mobile.os, 'mobile');
  assert.equal(mobile.isDesktop, false);
  assert.equal(mobile.filterGroup, 'all');
});

test('formatting and URL safety helpers handle edge cases cleanly', () => {
  assert.equal(isSafeHttpsUrl('https://github.com/hikoohq/hikoo/releases'), true);
  assert.equal(isSafeHttpsUrl('http://example.com/a.dmg'), false);
  assert.equal(isSafeHttpsUrl('javascript:alert(1)'), false);
  assert.equal(truncateHashMiddle(VALID_SHA_2), '01234567…abcdef');
  assert.equal(formatBytes(0, 'en'), null);
  assert.equal(formatBytes(Number.NaN, 'zh'), null);
  assert.equal(formatBytes(88 * 1024 * 1024, 'en'), '88.0 MB');
  assert.ok(formatPublishedDate('2026-12-14T00:00:00Z', 'en')?.includes('2026'));
  assert.equal(formatPublishedDate('not-a-date', 'zh'), null);
});

test('site static integrity, red-lines, contrast, i18n parity, links, and <=10MB budget all pass', () => {
  const result = runSiteChecks(SITE_ROOT);
  assert.equal(result.ok, true, `Site checks failed:\n${result.errors.join('\n')}`);
});
