/**
 * Hikoo Static Release Core (Pure ESM — runs identically in browser & Node tests)
 * Handles frozen `releases-latest.json` (schemaVersion: 1), GitHub Releases API fallback,
 * UA platform detection, safe URL validation, and human-readable formatting.
 */

export const GITHUB_REPO = 'hikoohq/hikoo';
export const GITHUB_RELEASES_URL = 'https://github.com/hikoohq/hikoo/releases';
export const GITHUB_LATEST_API_URL = 'https://api.github.com/repos/hikoohq/hikoo/releases/latest';

export const APP_CATALOG = Object.freeze([
  Object.freeze({
    id: 'desktop-main',
    contractName: 'Hikoo',
    primary: true,
    repoSlug: 'as-ai-has-written',
    repoUrl: 'https://github.com/hikoohq/as-ai-has-written',
    navKey: 'app_main',
  }),
  Object.freeze({
    id: 'sub-gateway',
    contractName: 'Gate of AI',
    primary: false,
    repoSlug: 'gate-of-ai',
    repoUrl: 'https://github.com/hikoohq/gate-of-ai',
    navKey: 'app_gateway',
  }),
  Object.freeze({
    id: 'sub-skill-mcp',
    contractName: 'Hand of AI',
    primary: false,
    repoSlug: 'hand-of-ai',
    repoUrl: 'https://github.com/hikoohq/hand-of-ai',
    navKey: 'app_tools',
  }),
  Object.freeze({
    id: 'sub-identity',
    contractName: 'Path of AI',
    primary: false,
    repoSlug: 'path-of-ai',
    repoUrl: 'https://github.com/hikoohq/path-of-ai',
    navKey: 'app_identity',
  }),
  Object.freeze({
    id: 'sub-workspace',
    contractName: 'Library of AI',
    primary: false,
    repoSlug: 'library-of-ai',
    repoUrl: 'https://github.com/hikoohq/library-of-ai',
    navKey: 'app_workspace',
  }),
  Object.freeze({
    id: 'sub-session',
    contractName: 'Echoes of AI',
    primary: false,
    repoSlug: 'echoes-of-ai',
    repoUrl: 'https://github.com/hikoohq/echoes-of-ai',
    navKey: 'app_session',
  }),
]);

export const PLATFORM_SLOTS = Object.freeze([
  Object.freeze({ id: 'macos-arm64', os: 'macos', arch: 'arm64', filterGroup: 'macos', preferredFormats: ['dmg', 'zip'] }),
  Object.freeze({ id: 'macos-x64', os: 'macos', arch: 'x64', filterGroup: 'macos', preferredFormats: ['dmg', 'zip'] }),
  Object.freeze({ id: 'windows-x64', os: 'windows', arch: 'x64', filterGroup: 'windows', preferredFormats: ['exe', 'msi', 'zip'] }),
  Object.freeze({ id: 'linux-x64', os: 'linux', arch: 'x64', filterGroup: 'linux', preferredFormats: ['deb', 'tar.gz', 'AppImage'] }),
]);

const NON_INSTALLER_EXT_RE = /\.(sha256|sha512|sig|asc|blockmap|yml|yaml|json|txt)$/i;
const SHA256_RE = /^(?:sha256:)?([a-fA-F0-9]{64})$/;

export function isSafeHttpsUrl(value) {
  if (typeof value !== 'string' || !value.trim()) return false;
  try {
    const parsed = new URL(value.trim());
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function normalizeSha256(value) {
  if (typeof value !== 'string') return null;
  const match = value.trim().match(SHA256_RE);
  return match ? match[1].toLowerCase() : null;
}

export function truncateHashMiddle(hash, head = 8, tail = 6) {
  const normalized = normalizeSha256(hash);
  if (!normalized) return '';
  if (normalized.length <= head + tail + 1) return normalized;
  return `${normalized.slice(0, head)}…${normalized.slice(-tail)}`;
}

export function formatBytes(bytes, lang = 'zh') {
  if (typeof bytes !== 'number' || !Number.isFinite(bytes) || bytes <= 0) {
    return null;
  }
  const units = ['B', 'KB', 'MB', 'GB'];
  let value = bytes;
  let unitIdx = 0;
  while (value >= 1024 && unitIdx < units.length - 1) {
    value /= 1024;
    unitIdx += 1;
  }
  const locale = lang === 'en' ? 'en-US' : 'zh-CN';
  const digits = unitIdx === 0 ? 0 : value >= 100 ? 0 : 1;
  const formatted = new Intl.NumberFormat(locale, {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value);
  return `${formatted} ${units[unitIdx]}`;
}

export function formatPublishedDate(isoString, lang = 'zh') {
  if (typeof isoString !== 'string' || !isoString.trim()) return null;
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return null;
  const locale = lang === 'en' ? 'en-US' : 'zh-CN';
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: lang === 'en' ? 'short' : 'numeric',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

export function normalizeOs(raw) {
  if (typeof raw !== 'string') return null;
  const v = raw.trim().toLowerCase();
  if (v === 'macos' || v === 'darwin' || v === 'mac' || v === 'osx') return 'macos';
  if (v === 'windows' || v === 'win32' || v === 'win') return 'windows';
  if (v === 'linux') return 'linux';
  return null;
}

export function normalizeArch(raw) {
  if (typeof raw !== 'string') return null;
  const v = raw.trim().toLowerCase();
  if (v === 'arm64' || v === 'aarch64' || v === 'apple-silicon') return 'arm64';
  if (v === 'x64' || v === 'amd64' || v === 'x86_64' || v === 'intel') return 'x64';
  if (v === 'universal') return 'universal';
  return null;
}

export function normalizeFormat(raw, filename = '') {
  const source = typeof raw === 'string' && raw.trim() ? raw.trim().toLowerCase().replace(/^\./, '') : '';
  if (source === 'dmg' || source === 'zip' || source === 'exe' || source === 'deb' || source === 'tar.gz' || source === 'appimage' || source === 'msi') {
    return source === 'appimage' ? 'AppImage' : source;
  }
  const lowerName = String(filename || '').toLowerCase();
  if (lowerName.endsWith('.tar.gz') || lowerName.endsWith('.tgz')) return 'tar.gz';
  if (lowerName.endsWith('.dmg')) return 'dmg';
  if (lowerName.endsWith('.exe')) return 'exe';
  if (lowerName.endsWith('.deb')) return 'deb';
  if (lowerName.endsWith('.zip')) return 'zip';
  if (lowerName.endsWith('.msi')) return 'msi';
  if (lowerName.endsWith('.appimage')) return 'AppImage';
  return source || 'bin';
}

export function normalizeArtifact(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const os = normalizeOs(raw.os);
  const arch = normalizeArch(raw.arch);
  const url = typeof raw.url === 'string' ? raw.url.trim() : '';
  if (!os || !arch || !isSafeHttpsUrl(url)) return null;

  const filename = typeof raw.filename === 'string' && raw.filename.trim()
    ? raw.filename.trim()
    : url.split('/').pop() || 'installer';
  const format = normalizeFormat(raw.format, filename);
  const sha256 = normalizeSha256(raw.sha256);
  const sizeBytes = typeof raw.sizeBytes === 'number' && Number.isFinite(raw.sizeBytes) && raw.sizeBytes > 0
    ? Math.floor(raw.sizeBytes)
    : 0;

  return {
    os,
    arch,
    format,
    filename,
    url,
    sha256,
    sizeBytes,
  };
}

export function createEmptyManifest() {
  const apps = {};
  for (const item of APP_CATALOG) {
    apps[item.id] = {
      id: item.id,
      name: item.contractName,
      version: null,
      artifacts: [],
    };
  }
  return {
    schemaVersion: 1,
    version: null,
    tag: null,
    channel: 'stable',
    publishedAt: null,
    releaseUrl: GITHUB_RELEASES_URL,
    notes: '',
    apps,
    hasArtifacts: false,
    totalArtifacts: 0,
  };
}

export function normalizeReleaseManifest(raw) {
  const base = createEmptyManifest();
  if (!raw || typeof raw !== 'object') return base;

  const version = typeof raw.version === 'string' && raw.version.trim() ? raw.version.trim().replace(/^v/, '') : null;
  const tag = typeof raw.tag === 'string' && raw.tag.trim() ? raw.tag.trim() : (version ? `v${version}` : null);
  const channel = typeof raw.channel === 'string' && raw.channel.trim() ? raw.channel.trim() : 'stable';
  const publishedAt = typeof raw.publishedAt === 'string' && !Number.isNaN(new Date(raw.publishedAt).getTime())
    ? raw.publishedAt
    : null;
  const releaseUrl = isSafeHttpsUrl(raw.releaseUrl) ? raw.releaseUrl.trim() : GITHUB_RELEASES_URL;
  const notes = typeof raw.notes === 'string' ? raw.notes : '';

  const rawApps = raw.apps && typeof raw.apps === 'object' ? raw.apps : {};
  let totalArtifacts = 0;

  for (const meta of APP_CATALOG) {
    const entry = rawApps[meta.id];
    const normalizedArtifacts = Array.isArray(entry?.artifacts)
      ? entry.artifacts.map(normalizeArtifact).filter(Boolean)
      : [];
    totalArtifacts += normalizedArtifacts.length;
    base.apps[meta.id] = {
      id: meta.id,
      name: typeof entry?.name === 'string' && entry.name.trim() ? entry.name.trim() : meta.contractName,
      version: typeof entry?.version === 'string' && entry.version.trim()
        ? entry.version.trim().replace(/^v/, '')
        : (normalizedArtifacts.length > 0 ? version : null),
      artifacts: normalizedArtifacts,
    };
  }

  return {
    schemaVersion: typeof raw.schemaVersion === 'number' ? raw.schemaVersion : 1,
    version,
    tag,
    channel,
    publishedAt,
    releaseUrl,
    notes,
    apps: base.apps,
    hasArtifacts: totalArtifacts > 0,
    totalArtifacts,
  };
}

export function matchArtifactsForSlot(artifacts, slot) {
  if (!Array.isArray(artifacts) || !slot) return [];
  const matches = artifacts.filter((a) => a.os === slot.os && (a.arch === slot.arch || a.arch === 'universal'));
  const rank = (fmt) => {
    const idx = slot.preferredFormats.indexOf(fmt);
    return idx === -1 ? 99 : idx;
  };
  return matches.slice().sort((a, b) => rank(a.format) - rank(b.format));
}

export function detectPlatform(env = {}) {
  const ua = String(env.userAgent || '');
  const platform = String(env.platform || '');
  const uad = env.userAgentData && typeof env.userAgentData === 'object' ? env.userAgentData : null;

  const isMobileUa = /Android|iPhone|iPad|iPod|Mobile/i.test(ua) || uad?.mobile === true;
  if (isMobileUa) {
    return {
      os: 'mobile',
      arch: null,
      slotId: null,
      filterGroup: 'all',
      isDesktop: false,
    };
  }

  const uadPlatform = String(uad?.platform || '').toLowerCase();
  const uadArch = String(uad?.architecture || '').toLowerCase();

  const isMac = uadPlatform === 'macos' || /Macintosh|Mac OS X/i.test(ua) || /Mac/i.test(platform);
  if (isMac) {
    const isExplicitIntel = uadArch === 'x86' || uadArch === 'x64' || /x86_64|IntelMac/i.test(ua);
    const isExplicitArm = uadArch === 'arm' || uadArch === 'arm64' || /arm64|aarch64/i.test(ua);
    const arch = isExplicitArm ? 'arm64' : isExplicitIntel ? 'x64' : 'arm64';
    return {
      os: 'macos',
      arch,
      slotId: arch === 'x64' ? 'macos-x64' : 'macos-arm64',
      filterGroup: 'macos',
      isDesktop: true,
    };
  }

  const isWin = uadPlatform === 'windows' || /Windows NT|Win64|WOW64/i.test(ua) || /Win/i.test(platform);
  if (isWin) {
    return {
      os: 'windows',
      arch: 'x64',
      slotId: 'windows-x64',
      filterGroup: 'windows',
      isDesktop: true,
    };
  }

  const isLinux = uadPlatform === 'linux' || (/Linux/i.test(ua) && !/Android/i.test(ua)) || /Linux/i.test(platform);
  if (isLinux) {
    return {
      os: 'linux',
      arch: 'x64',
      slotId: 'linux-x64',
      filterGroup: 'linux',
      isDesktop: true,
    };
  }

  return {
    os: 'unknown',
    arch: null,
    slotId: null,
    filterGroup: 'all',
    isDesktop: false,
  };
}

function classifyAppIdFromFilename(filename) {
  const lower = filename.toLowerCase();
  if (/gate[-_ ]of[-_ ]ai|sub[-_]gateway/.test(lower)) return 'sub-gateway';
  if (/hand[-_ ]of[-_ ]ai|sub[-_]skill[-_]mcp|skill[-_]mcp/.test(lower)) return 'sub-skill-mcp';
  if (/path[-_ ]of[-_ ]ai|sub[-_]identity/.test(lower)) return 'sub-identity';
  if (/library[-_ ]of[-_ ]ai|sub[-_]workspace/.test(lower)) return 'sub-workspace';
  if (/echoes[-_ ]of[-_ ]ai|sub[-_]session/.test(lower)) return 'sub-session';
  return 'desktop-main';
}

function classifyOsFromFilename(filename) {
  const lower = filename.toLowerCase();
  if (lower.endsWith('.dmg') || /(?:^|[-_.])(mac|macos|darwin|osx)(?:[-_.]|$)/.test(lower)) return 'macos';
  if (lower.endsWith('.exe') || lower.endsWith('.msi') || /(?:^|[-_.])(win|win32|windows)(?:[-_.]|$)/.test(lower)) return 'windows';
  if (lower.endsWith('.deb') || lower.endsWith('.appimage') || lower.endsWith('.tar.gz') || /(?:^|[-_.])linux(?:[-_.]|$)/.test(lower)) return 'linux';
  return null;
}

function classifyArchFromFilename(filename, os) {
  const lower = filename.toLowerCase();
  if (/(?:^|[-_.])(arm64|aarch64|apple[-_]?silicon)(?:[-_.]|$)/.test(lower)) return 'arm64';
  if (/(?:^|[-_.])(x64|amd64|x86_64|intel)(?:[-_.]|$)/.test(lower)) return 'x64';
  if (/(?:^|[-_.])universal(?:[-_.]|$)/.test(lower)) return 'universal';
  if (os === 'windows' || os === 'linux') return 'x64';
  return null;
}

export function parseGitHubRelease(release) {
  const base = createEmptyManifest();
  if (!release || typeof release !== 'object') return base;

  const tag = typeof release.tag_name === 'string' && release.tag_name.trim() ? release.tag_name.trim() : null;
  const version = tag ? tag.replace(/^v/, '') : null;
  const releaseUrl = isSafeHttpsUrl(release.html_url) ? release.html_url.trim() : GITHUB_RELEASES_URL;
  const publishedAt = typeof release.published_at === 'string' && !Number.isNaN(new Date(release.published_at).getTime())
    ? release.published_at
    : null;
  const notes = typeof release.body === 'string' ? release.body : '';
  const channel = release.prerelease ? 'prerelease' : 'stable';

  const appsMap = {};
  for (const meta of APP_CATALOG) {
    appsMap[meta.id] = {
      name: meta.contractName,
      version: null,
      artifacts: [],
    };
  }

  const assets = Array.isArray(release.assets) ? release.assets : [];
  for (const asset of assets) {
    if (!asset || typeof asset !== 'object') continue;
    const filename = typeof asset.name === 'string' ? asset.name.trim() : '';
    const url = typeof asset.browser_download_url === 'string' ? asset.browser_download_url.trim() : '';
    if (!filename || NON_INSTALLER_EXT_RE.test(filename) || !isSafeHttpsUrl(url)) continue;

    const os = classifyOsFromFilename(filename);
    const arch = classifyArchFromFilename(filename, os);
    if (!os || !arch) continue;

    const appId = classifyAppIdFromFilename(filename);
    const format = normalizeFormat('', filename);
    const sha256 = normalizeSha256(asset.digest || asset.sha256 || '');
    const sizeBytes = typeof asset.size === 'number' && Number.isFinite(asset.size) && asset.size > 0
      ? Math.floor(asset.size)
      : 0;

    appsMap[appId].artifacts.push({
      os,
      arch,
      format,
      filename,
      url,
      sha256,
      sizeBytes,
    });
    if (!appsMap[appId].version && version) {
      appsMap[appId].version = version;
    }
  }

  return normalizeReleaseManifest({
    schemaVersion: 1,
    version,
    tag,
    channel,
    publishedAt,
    releaseUrl,
    notes,
    apps: appsMap,
  });
}

async function fetchJsonWithTimeout(url, fetchImpl, timeoutMs, headers = {}) {
  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;
  try {
    const response = await fetchImpl(url, {
      headers,
      signal: controller ? controller.signal : undefined,
    });
    const status = response.status;
    if (!response.ok) {
      return { ok: false, status, data: null };
    }
    const data = await response.json();
    return { ok: true, status, data };
  } catch (error) {
    return { ok: false, status: 0, data: null, error };
  } finally {
    if (timer) clearTimeout(timer);
  }
}

export async function loadReleaseData({
  manifestUrl = '../releases-latest.json',
  githubApiUrl = GITHUB_LATEST_API_URL,
  fetchImpl = globalThis.fetch,
  forceGitHub = false,
  allowGitHubFallback = true,
  fallbackOnEmptyManifest = false,
  timeoutMs = 4000,
} = {}) {
  let staticManifest = null;

  if (typeof fetchImpl === 'function' && manifestUrl) {
    const res = await fetchJsonWithTimeout(manifestUrl, fetchImpl, timeoutMs, {
      Accept: 'application/json',
    });
    if (res.ok && res.data && typeof res.data === 'object') {
      staticManifest = normalizeReleaseManifest(res.data);
      if (!forceGitHub && staticManifest.hasArtifacts) {
        return {
          manifest: staticManifest,
          source: 'static',
          status: 'ready',
          fallbackAttempted: false,
          fallbackReason: null,
        };
      }
      if (!forceGitHub && !fallbackOnEmptyManifest) {
        return {
          manifest: staticManifest,
          source: 'static',
          status: 'pending',
          fallbackAttempted: false,
          fallbackReason: null,
        };
      }
    }
  }

  if (allowGitHubFallback && typeof fetchImpl === 'function' && githubApiUrl) {
    const ghRes = await fetchJsonWithTimeout(githubApiUrl, fetchImpl, timeoutMs, {
      Accept: 'application/vnd.github+json',
    });
    if (ghRes.ok && ghRes.data) {
      const ghManifest = parseGitHubRelease(ghRes.data);
      if (staticManifest?.hasArtifacts && staticManifest.version === ghManifest.version) {
        for (const { id } of APP_CATALOG) {
          const app = ghManifest.apps[id];
          if (app.artifacts.length === 0) {
            const { artifacts, version } = staticManifest.apps[id];
            app.artifacts = artifacts;
            app.version = version;
          }
        }
        ghManifest.totalArtifacts = Object.values(ghManifest.apps).reduce((total, app) => total + app.artifacts.length, 0);
        ghManifest.hasArtifacts = ghManifest.totalArtifacts > 0;
      }
      if (ghManifest.hasArtifacts || ghManifest.version) {
        return {
          manifest: ghManifest,
          source: 'github-api',
          status: ghManifest.hasArtifacts ? 'ready' : 'pending',
          fallbackAttempted: true,
          fallbackReason: null,
        };
      }
    }

    const fallbackReason = ghRes.status === 404
      ? 'not_found'
      : (ghRes.status === 403 || ghRes.status === 429)
        ? 'rate_limit'
        : 'network_error';

    if (staticManifest) {
      return {
        manifest: staticManifest,
        source: 'static',
        status: 'pending',
        fallbackAttempted: true,
        fallbackReason,
      };
    }

    return {
      manifest: createEmptyManifest(),
      source: 'fallback',
      status: fallbackReason === 'not_found' ? 'pending' : 'unavailable',
      fallbackAttempted: true,
      fallbackReason,
    };
  }

  return {
    manifest: staticManifest || createEmptyManifest(),
    source: staticManifest ? 'static' : 'fallback',
    status: staticManifest ? 'pending' : 'unavailable',
    fallbackAttempted: false,
    fallbackReason: null,
  };
}
