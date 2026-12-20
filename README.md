<!-- Animated header -->
<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:123D2A,50:176B45,100:C6A15B&height=190&section=header&text=Toffee%20Auto%20Update&fontSize=38&fontColor=FFF8E8&animation=fadeIn&fontAlignY=38&desc=Automated%20Playlist%20Delivery&descAlignY=58&descSize=16" width="100%" alt="Toffee Auto Update animated header">
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/Kafi-1/Toffee-Auto-Update/main/image/toffee_logo.jpeg" alt="Toffee logo" width="125">
</p>

<h3 align="center">
  <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=500&size=18&pause=1200&color=176B45&center=true&vCenter=true&width=650&lines=Automated+Toffee+playlist+updates;M3U+%2B+JSON+delivery;Powered+by+GitHub+Actions+%26+Cloudflare" alt="Animated project description">
</h3>

<p align="center">
  <a href="https://github.com/Kafi-1/Toffee-Auto-Update"><img src="https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge&logo=github" alt="GitHub repository"></a>
  <a href="https://kafi.dev.bd"><img src="https://img.shields.io/badge/Developer-KaFi-176B45?style=for-the-badge" alt="KaFi"></a>
  <img src="https://img.shields.io/badge/Made%20in-Bangladesh-006A4E?style=for-the-badge" alt="Made in Bangladesh">
</p>

<p align="center">
  <img src="https://img.shields.io/github/last-commit/Kafi-1/Toffee-Auto-Update?style=flat-square&color=176B45" alt="Last commit">
  <img src="https://img.shields.io/github/repo-size/Kafi-1/Toffee-Auto-Update?style=flat-square&color=C6A15B" alt="Repository size">
  <img src="https://img.shields.io/github/license/Kafi-1/Toffee-Auto-Update?style=flat-square" alt="License">
</p>

---

## Overview

**Toffee Auto Update** automates the publishing of Toffee channel playlist data. The project is designed to keep playlist and JSON data endpoints updated through an automated workflow, so supported players and applications can use a consistent source.

## Live endpoints

| Resource | URL |
|---|---|
| M3U playlist | [playlists.m3u](https://coffe.kafi-tv.xyz.ci/playlists.m3u) |
| JSON channel data | [index.json](https://coffe.kafi-tv.xyz.ci/index.json) |

Use the M3U endpoint in an IPTV/media player that supports network playlists. Developers can use the JSON endpoint in compatible websites or applications.

## Features

- Automated playlist-data update workflow.
- M3U playlist endpoint for compatible media players.
- JSON endpoint for application and web integrations.
- Hosted public endpoints for convenient access.
- GitHub-based project workflow; no separate VPS is required for the repository automation.

## How to use

### Android phones and Android TV

1. Install a media player that supports network M3U playlists.
2. Open the player's option to add a playlist by URL.
3. Paste the endpoint below:

```text
https://coffe.kafi-tv.xyz.ci/playlists.m3u
```

4. Save or refresh the playlist in your player.

### Websites and applications

For integrations that support the project's JSON structure, use:

```text
https://coffe.kafi-tv.xyz.ci/index.json
```

Your application must support the data format and any playback requirements of the source streams.

## Project technology

<p align="center">
  <img src="https://img.shields.io/badge/GitHub_Actions-2088FF?style=for-the-badge&logo=githubactions&logoColor=white" alt="GitHub Actions">
  <img src="https://img.shields.io/badge/Cloudflare-F38020?style=for-the-badge&logo=cloudflare&logoColor=white" alt="Cloudflare">
  <img src="https://img.shields.io/badge/M3U-Playlist-176B45?style=for-the-badge" alt="M3U">
  <img src="https://img.shields.io/badge/JSON-Data-C6A15B?style=for-the-badge" alt="JSON">
</p>

- **GitHub Actions** — workflow automation.
- **Cloudflare Workers / KV** — playlist delivery and supporting data.
- **M3U and JSON** — published playlist and channel-data formats.

## Developer & maintainer

<p align="center">
  <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=24&pause=1600&color=176B45&center=true&vCenter=true&width=520&lines=Abdullah+Al+KaFi;Student+%E2%80%A2+Developer+%E2%80%A2+Tech+Enthusiast" alt="Animated developer identity">
</p>

<p align="center">
  <a href="https://kafi.dev.bd">Portfolio</a> ·
  <a href="https://github.com/Kafi-1">GitHub</a> ·
  <a href="mailto:me@kafi.dev.bd">Email</a>
</p>

### Websites & projects

| Project | Website |
|---|---|
| KaFi Portfolio | [kafi.dev.bd](https://kafi.dev.bd) |
| KaFi TV | [kafi.store.cv](https://kafi.store.cv) |
| Hafezy Quran | [hafezyquran.xyz](https://hafezyquran.xyz) |
| Chilmari E Shop | [chilmarieshop.top](https://chilmarieshop.top) |
| Chip Mine | [chipmine.new.tg](https://chipmine.new.tg) |
| Birthday Box | [birthdaybox.xyz.ci](https://birthdaybox.xyz.ci) |

---

## Important notice

This repository is provided for educational and technical demonstration purposes. Toffee and its content are the property of their respective owners. This project is not affiliated with, endorsed by, or officially connected to Toffee or Banglalink.

Availability of channels and streams may depend on regional restrictions, source availability, and the policies of the respective content providers. Use the endpoints only where you have the right and permission to access the content. The maintainer does not host or claim ownership of third-party content.

## Support

For project-related questions or issues, use the repository's [GitHub Issues](https://github.com/Kafi-1/Toffee-Auto-Update/issues).

<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:C6A15B,50:176B45,100:123D2A&height=110&section=footer" width="100%" alt="Decorative animated footer">
  <sub>Maintained by <a href="https://kafi.dev.bd">Abdullah Al KaFi</a> · Bangladesh 🇧🇩</sub>
</p>
