# Hunter Reborn – Website

**Provided by CreCraft Studios**

Hunter Reborn is a community-driven preservation project focused on bringing the original theHunter Classic experience back to life.

This repository contains the **static frontend website** for Hunter Reborn. It provides the website interface and presentation layer used by the Hunter Reborn project.

This repository does not contain the Hunter Reborn API or Game Server.

---

## About This Repository

This repository contains the frontend website files, including:

- Website layout and navigation.
- User interface and visual components.
- Hunt Now interface and interactive hunting map.
- Store interface and item information displays.
- Player account interface.
- Website styling and assets.
- Other frontend functionality.

The website communicates with external backend services to provide account-related and game-related functionality.

---

## Project Architecture

Hunter Reborn is separated into independently maintained components.

| Component | Description |
|---|---|
| **Hunter Reborn Website** | Static frontend website (this repository). |
| [Hunter Reborn API](https://github.com/CreCraft-Studios/HunterReborn-API) | Backend API responsible for website and account-related services. |
| [Hunter Reborn Game Server](https://github.com/CreCraft-Studios/HunterReborn-Gameserver) | Backend services responsible for communicating with the original theHunter Classic game client and providing game functionality. |
| [Hunter Reborn Launcher](https://github.com/CreCraft-Studios/HunterRebornLauncher) | Windows application used to launch and connect the original game client. |
| [Hunter Reborn News](https://github.com/CreCraft-Studios/HunterReborn) | Hosts the json files for the news window. |

Each component has its own repository and serves a separate purpose.

**Important:** Cloning this repository alone will not provide a complete, operational Hunter Reborn installation. The corresponding backend services must be configured and available for functionality that depends on them.

---

## Configuration

Hunter Reborn uses a central configuration file to define the URLs used by the website.

The configuration file is located at:

`/javascript/CONFIG.js`

Before hosting your own instance, you will need to edit this file to point to your own service URLs.

### Configuration Options

| Setting | Description |
|---|---|
| `base` | Base URL of the website hosting the Hunter Reborn frontend. |
| `api` | URL of your Hunter Reborn API instance. |
| `static` | URL used for static resources. |
| `news` | URL of the news service. |

### Example Configuration

```javascript
(function () {
    window.HR = {};

    HR.urls = {
        base: "https://your-domain.com",
        api: "https://api.your-domain.com",
        static: "https://your-domain.com",
        news: "https://news.your-domain.com"
    };
})();
```

**Important:** Replace the example URLs with the appropriate addresses for your hosting environment before deploying the website.

---

## Installation and Hosting

This repository contains static website files and can be hosted using a compatible web server.

### Requirements

- A web server capable of serving static website files.
- Access to a configured Hunter Reborn API instance for backend-dependent functionality.
- Appropriate configuration of the service URLs in `/javascript/CONFIG.js`.

### Setup

1. Clone or download this repository.
2. Open `/javascript/CONFIG.js`.
3. Update the service URLs to match your hosting environment.
4. Upload the website files to your web server.
5. Ensure your Hunter Reborn API and other required services are accessible.
6. Access your hosted website through your configured domain.

Additional configuration may be required depending on your hosting environment.

---

## Licensing

Hunter Reborn is licensed under the **GNU Affero General Public License v3.0 (AGPL-3.0)**, subject to the exclusions and additional terms documented in the `COPYRIGHT` file.

Please review the following files before using, modifying or redistributing this project:

- `LICENSE` – GNU Affero General Public License v3.0.
- `COPYRIGHT` – Copyright notices, excluded assets and additional attribution requirements.

### Excluded Assets

Certain assets are expressly excluded from the AGPL-3.0 licence.

Refer to the `COPYRIGHT` file for details.

### Attribution

Publicly accessible hosted versions must comply with the applicable attribution terms documented in the `COPYRIGHT` file.

The required attribution is:

**Powered by Hunter Reborn – Provided by CreCraft Studios**

---

## Third-Party Dependencies

This project may reference externally hosted third-party libraries and resources.

Such libraries and resources remain subject to their respective licences and terms of use.

---

## Disclaimer

Hunter Reborn is an independent community preservation project.

It is not affiliated with, endorsed by, or officially supported by Expansive Worlds or Avalanche Studios.

theHunter Classic and associated trademarks, game assets and intellectual property remain the property of their respective owners.

---

## Credits

**Hunter Reborn**

Developed and maintained by **CreCraft Studios**.

Website: https://hunterreborn.crecraftstudios.com

GitHub: https://github.com/CreCraft-Studios