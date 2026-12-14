---
title: My Homelab Setup
date: "2026-11-17"
tags: [tech, projects]
---
In 2025, I repurposed my old college laptop as a home server. It was just collecting dust and PewDiePie's video [I installed Linux (so should you)]( https://www.youtube.com/watch?v=pVI_smLgTY0) inspired me to breathe new life into the laptop. I installed Archlinux and configured it to prevent sleep on lid close and stay between 75-80% charge for battery longevity (no [spicy pillows here](https://en.wiktionary.org/wiki/spicy_pillow#/media/File:Expanded_lithium-ion_polymer_battery_from_an_Apple_iPhone_3GS.jpg)). For remote access, I have a Wireguard VPN so only the Wireguard port is exposed on my router. Between the VPN and my other local services is a Caddy Server which is both a reverse proxy and TLS cert manager for HTTPS.

```mermaid
  

flowchart LR

    Internet((Internet)) <--> CF[Cloudflare DNS]

  

    CF --> Root[eggtart.dev]

    Root --> External[External Web Hosting]

  

    subgraph DNS["DNS Only Records"]

        direction TB

        PhotosDNS[photos.eggtart.dev]

        HomeDNS[home.eggtart.dev]

    end

  

    CF --> PhotosDNS

    CF --> HomeDNS

  

    subgraph Server["Local Homelab Server"]

        direction TB

  

        WG[WireGuard VPN]

        Caddy["Caddy Reverse Proxy<br/>HTTPS / Certificate Management"]

  

        subgraph Services["Internal Services"]

            direction TB

            Photos[Immich]

            Home[Home Assistant]

        end

  

        WG --> Caddy

        Caddy -->|HTTPS| Photos

        Caddy -->|HTTPS| Home

    end

  

    PhotosDNS -.-> WG

    HomeDNS -.-> WG

  

    Caddy <-->|DNS-01 Challenge via Cloudflare API| CF
```

The main service I am running is [Immich](https://immich.app/), which is a photo and video management software similar to Icloud and Google Photos. Across my family we have around 500GB of storage being used. At some point when we start hitting the 1TB range I'll probably upgrade this setup to a dedicated NAS. But for now, I just have a systemd service that does nightly backups to an external HDD. 

Out of curiosity, I checked my average power consumption using a power meter plug I checked out at my local library (Still can't believe they had these to borrow. Support your local library!) My laptop uses about 300W a day which in Hawaii comes out to ~$3.70 a month. Sadly the kWh rate in Hawaii is double what it was in Los Angeles, but it still comes out cheaper than a family icloud subscription. 


![laptop](IMG_8576.jpeg)
### Specs
ASUS A15 Laptop
- OS: Archlinux w/ Gnome Desktop Environment
- CPU:  AMD Ryzen 7 4800H
- GPU: GeForce GTX 1660 Ti Mobile
- Memory: 16 GiB
- Storage: 500 GB SSD + 1TB SSD



### What's Next
I definitely want to move my Immich server to a dedicated NAS eventually. Half of my laptop screen is dead and I'm not sure when the rest of the hardware will start to deteriorate, so it will be good to have something dedicated to media storage with RAID backups. 

I also want to add a DNS server like [pi-hole ](https://pi-hole.net/) to block ads and trackers at the DNS level rather than relying on device-level ad blockers.


