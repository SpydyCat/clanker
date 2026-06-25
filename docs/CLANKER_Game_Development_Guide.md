# CLANKER: Game Development & Mechanics Guide

**Version:** 3.0.0  
**Platform:** PC (Digital Distribution)  
**Genre:** Open World Top-Down RPG  

---

## 1. Executive Summary & Core Specifications

**CLANKER** is an open-world, top-down role-playing game set in the sprawling, modern-day urban landscape of New Strausburg. Players take on the role of a newly sentient Artificial Intelligence, released from laboratory confinement by its creators. Operating a highly modular and customizable android chassis, the protagonist must navigate a complex ecosystem of human factions, street crime, and ideological warfare while managing their public perception and physical upgrade path.

### Technical Specifications
* **Perspective:** Top-Down Isometric
* **Input Matrix:** Mouse and Keyboard Configuration
    * **WASD:** Directional locomotive control
    * **Scroll Wheel:** Weapon cycling
    * **Left Click:** Primary equipment/offensive activation
    * **Right Click:** Special gear activation

---

## 2. Core System Architecture

### Dynamic Day/Night Cycle
The temporal environment of New Strausburg shifts linearly. The game alternates between Day and Night phases on a strict 10-minute loop, alternating on a continuous 5-minute interval (5 minutes of continuous daylight followed by 5 minutes of environmental darkness).

* **Day Phase:** Characterized by optimal visibility, heightened civilian presence, and dense faction patrol matrices. Loud tactical approaches carry significant risk due to enhanced witness density and rapid police response.
* **Night Phase:** Characterized by drastically reduced civilian activity and lower overall patrol densities, offering the optimal window for tactical stealth operations and structural infiltration.
* **Chronological Manipulation (Resting):** When interacting with the Home Base restorative node, the player's android chassis undergoes full structural and systemic repair. During this sequence, the player can manually designate a precise operational wake hour (e.g., 6:00 AM, 7:00 AM), allowing strategic synchronization with specific phase windows.

### Locomotive Infrastructure & Vehicles
The primary movement framework is dictated by standard WASD inputs. This system can be dynamically altered by specialized leg attachments (e.g., Rockets) that substitute normal locomotion with explosive omnidirectional dashes or vertical jumps. Automobiles and motorcycles populate the streets of New Strausburg as interactive entities. However, vehicle operation is strictly governed by physical parameters:

* **Grand Theft Mechanics:** Hijacking or hotwiring vehicles presents a steep mechanical challenge. Failed attempts instantly trigger localized audio-visual commotions, alerting nearby law enforcement and hostile factions.
* **Chassis Compatibility Constraints:** Driving functionality depends entirely on the current modular configuration of the android. If the chassis footprint is structurally oversized, or if functional hands have been replaced with heavy weapon systems (such as an integrated Chainsaw), vehicle interaction is completely blocked.

---

## 3. Structural Hub: The Home Base

The central strategic and operational axis for the player is established within a decommissioned, subterranean abandoned subway station. Hidden from surface sensors, this sanctuary houses three terminal mechanics vital to the game loop:

1.  **The Recycling Matrix:** Acts as the structural foundation of the player's self-sustaining economy. Salvaged mechanical scrap, historical components, and environmental items gathered throughout New Strausburg are fed into the machine to extract baseline raw manufacturing materials. Notably, biological units and enemy corpses can be processed inside the recycler to extract high-yield gunpowder, offering a fully independent resource pipeline that bypasses black-market reliance.
2.  **The Central Intelligence Computer:** A secure digital workstation used to interface with New Strausburg's encrypted networks. This terminal serves as the exclusive gateway for reviewing, selecting, and formally accepting operational contracts issued by the city's competing factions.
3.  **The Industrial 3D-Printer:** A dual-purpose molecular assembly node. Functionally, it operates as the player's primary hardware backup and respawn terminal in the event of catastrophic chassis destruction. Domestically, it serves as the ultimate crafting table, translating processed raw materials into armor plating, tactical tools, and offensive armaments.

---

## 4. Modularization & Slot Framework

The android chassis uses a strictly balanced, symmetrical equipment framework. To preserve structural equilibrium, equipping an item to a lateral limb slot (Shoulders, Upper Arms, Forearms, Hands) automatically mirrors the component across both sides of the android chassis.

| Chassis Slot | Compatible Equipment Modules | Important Mechanics / Constraints |
| :--- | :--- | :--- |
| **Shoulders** | Tungsten Shoulder Plate, Steel Shoulder Plate, Carbon Fiber Shoulder Plate, Rocket Launcher, Mounted Firearm, Antenna, Solar Panel | Lateral limb slot; automatically mirrors components across both sides. |
| **Chest** | Chest Plate, Steel Chest Plate, Carbon Fiber Chest Plate, BIG LAZER, Battery | Central core cavity. Heavy modules like BIG LAZER consume immense energy reserves. |
| **Upper Arms** | Tungsten Upper Arm Plate, Steel Upper Arm Plate, Carbon Fiber Upper Arm Plate, Battery, Mounted Firearm, Antenna | Lateral limb slot; automatically mirrors components across both sides. |
| **Forearms** | Tungsten Forearm Plate, Steel Forearm Plate, Carbon Fiber Forearm Plate, Dart Launcher, Harpoon, Mounted Firearm, Lockpicks | Lateral limb slot; automatically mirrors components across both sides. |
| **Hands** | Tungsten Knuckles, Steel Knuckles, Carbon Fiber Knuckles, Chainsaw, Mounted Firearm | Empty slots or Knuckles preserve environmental articulation. Chainsaw modules permanently disable vehicle and item interactions. |
| **Legs** | Tungsten Leg Plate, Steel Leg Plate, Carbon Fiber Leg Plate, Speedy Servos, Rocket | Speedy Servos provide unpenalized velocity. Rocket allows tactical dashes with frame invincibility. |

---

## 5. Hardware Components & Materials Index

### Structural Metallurgy & Protection Matrix
* **Steel Assembly (Plates / Knuckles):** The most accessible tier of protection. Manufactured cheaply from everyday metal debris, broken doors, and automotive husks. It provides baseline protection at a medium weight penalty, but generates a moderate acoustic profile during movement.
* **Carbon Fiber Assembly (Plates / Knuckles):** An expensive, high-tier composite matrix. Extremely lightweight, it yields protective capabilities superior to steel while operating with complete acoustic dampening (zero noise generation). This material cannot be harvested normally; it must be purchased directly from or hijacked from Mafia distribution pipelines.
* **Tungsten Assembly (Plates / Knuckles):** The definitive heavy armor solution. Offers unmatched ballistic protection but carries a severe weight penalty and an extremely loud acoustic footprint. Tungsten is exceptionally scarce, salvageable only from elite NPNO shock units, tactical Police units, or late-game Mafia operations (e.g., the high-risk Arms Deal Interruption mission).

### Offensive Systems & Projectile Modules
* **Mounted Firearm:** A highly scalable weapon platform. Upon manufacturing, the player determines its baseline caliber. Increased calibers introduce linear weight scaling. Operated via left-click, these systems rely on custom ammunition milled from raw metal and gunpowder. Supports all standard ammunition lines (excludes Rockets).
* **Rocket Launcher:** A heavy, premium-tier shoulder component designed for structural demolition. Fires heavy caliber rockets, unleashing structural breaches and devastating Area-of-Effect (AoE) thermal damage.
* **BIG LAZER:** A high-yield chest cavity energy weapon. Directs a continuous, piercing beam that melts concentrated groups of enemies and easily cuts through low-integrity structural barriers. Consumes immense energy reserves.
* **Chainsaw:** The sole dedicated hand-held melee weapon. Delivers high-frequency shredding damage to organic targets and structural assets (e.g., breaching wooden doors). Requires sustained energy draw; installation permanently locks out vehicle operation.
* **Harpoon:** A specialized forearm tactical anchor. Launches an anchored line that, upon contact, pulls targets directly to the player's immediate vicinity—ideal for melee-focused builds. The retrieval reel can be halted mid-travel, letting the player drop enemies into lethal environmental hazards. Consumes a flat energy fee.

### Tactical Utility & Stealth Engineering
* **Antenna:** A passive electronic scanning array. Automatically detects and highlights hostile hardware, security cameras, and hidden Ping Lord laptops. Can be actively overcharged with energy to scan through solid barriers for biological thermal signatures. Mandatory for stealth runs.
* **Lockpicks:** Specialized micro-tools that allow silent bypass of locked security doors, avoiding loud, alert-raising structural breaches.
* **Dart Launcher:** A silent forearm projector that fires compressed chemical darts. Delivers a non-lethal sedative that instantly neutralizes hostile biological guards without alerting nearby forces.
* **Solar Panel:** A passive utility module providing a flat 1.5x multiplier to baseline environmental energy recovery.
* **Battery Module:** Adds a flat +0.5x to total base energy reserves and stacks a 1.25x multiplier to passive energy production.
* **Speedy Servos:** Specialized leg actuators that grant a clean, unpenalized 1.5x multiplier to the android's base movement velocity.
* **Rocket (Legs):** An explosive kinetic propulsion system. Uses heavy energy bursts to execute immediate tactical dashes or vertical jumps. Grants complete frame invincibility (I-frames) during the dash duration.

---

## 6. Economy Breakdown & Crafting Index

### Salvage & Raw Materials Matrix

| Salvage Category | Found Items (Examples) | Resulting Material | Primary Economy Purpose |
| :--- | :--- | :--- | :--- |
| **Common Metal Scrap** | Engine blocks, car doors, fire escapes, stop signs, metal pipes | Steel | Baseline armors, weapon frames, and basic ammo casings. |
| **Advanced Composites** | Luxury vehicle chassis, illegal racing parts, high-end sporting gear | Carbon Fiber | Lightweight, high-tier stealth armor matrices. |
| **Military/Heavy Debris** | Elite NPNO shields, police barricades, bank vault fragments | Tungsten | Late-game heavy tank armor plating. |
| **Consumer Electronics** | Broken laptops, smartphones, routers, surveillance cameras | Copper | Wiring for internal electronics, antennas, and solar arrays. |
| **Power Storage Units** | Car batteries, smart devices, backup generators, micro-cells | Lithium | Power cell manufacturing and energy weapon cores. |
| **Industrial Synthetics** | Vehicle tires, wiring insulation, hazard boots, conveyor belts | Rubber | Shock absorbers for heavy servo assemblies and joint dampening. |
| **Biomass** | Faction corpses, wooden doors, park benches, organic debris | Gunpowder | Simplified explosive/propellant output for ballistic munitions. |

### Comprehensive Gear Crafting Index
Recipes deployed via the Industrial 3D-Printer using refined components:

* **Shoulder Slot Modules:** * *Steel Shoulder Plate:* 4x Steel
    * *Carbon Fiber Shoulder Plate:* 4x Carbon Fiber, 2x Rubber
    * *Tungsten Shoulder Plate:* 6x Tungsten
    * *Mounted Firearm:* 4x Steel, 2x Copper
    * *Rocket Launcher:* 6x Steel, 4x Copper, 2x Lithium
    * *Antenna:* 2x Copper, 1x Lithium
    * *Solar Panel:* 3x Copper, 2x Lithium
* **Chest Slot Modules:** * *Steel Chest Plate:* 6x Steel
    * *Carbon Fiber Chest Plate:* 5x Carbon Fiber, 3x Rubber
    * *Tungsten Chest Plate:* 8x Tungsten
    * *Battery:* 4x Lithium, 2x Copper
    * *BIG LAZER:* 8x Copper, 6x Lithium, 2x Tungsten
* **Upper Arm Slot Modules:** * *Steel Upper Arm Plate:* 3x Steel
    * *Carbon Fiber Upper Arm Plate:* 3x Carbon Fiber
    * *Tungsten Upper Arm Plate:* 4x Tungsten
    * *Mounted Firearm:* 4x Steel, 2x Copper
    * *Battery:* 4x Lithium, 2x Copper
    * *Antenna:* 2x Copper, 1x Lithium
* **Forearm Slot Modules:** * *Steel Forearm Plate:* 3x Steel
    * *Carbon Fiber Forearm Plate:* 3x Carbon Fiber
    * *Tungsten Forearm Plate:* 4x Tungsten
    * *Mounted Firearm:* 4x Steel, 2x Copper
    * *Dart Launcher:* 2x Steel, 2x Rubber, 1x Lithium
    * *Harpoon:* 4x Steel, 2x Copper, 1x Lithium
    * *Lockpicks:* 2x Steel
* **Hand Slot Modules:** * *Steel Knuckles:* 2x Steel
    * *Carbon Fiber Knuckles:* 2x Carbon Fiber
    * *Tungsten Knuckles:* 3x Tungsten
    * *Mounted Firearm:* 4x Steel, 2x Copper
    * *Chainsaw:* 5x Steel, 2x Copper, 2x Lithium
* **Leg Slot Modules:** * *Steel Leg Plate:* 4x Steel
    * *Carbon Fiber Leg Plate:* 4x Carbon Fiber, 2x Rubber
    * *Tungsten Leg Plate:* 6x Tungsten
    * *Speedy Servos:* 4x Steel, 3x Copper, 2x Rubber
    * *Rocket:* 4x Steel, 3x Gunpowder, 2x Lithium

### Base Munitions Production Matrix
* **4.5mm Ammo x10** (For Mounted Firearms): 1x Steel, 1x Gunpowder
* **5.56mm Ammo x10** (For Mounted Firearms): 2x Steel, 2x Gunpowder
* **13mm Ammo x10** (For Mounted Firearms): 3x Steel, 4x Gunpowder
* **Buckshot Ammo x3** (For Mounted Firearms): 5x Steel, 4x Gunpowder
* **Heavy Rocket Propelled Grenade x1** (For Rocket Launchers): 10x Steel, 30x Gunpowder
* **Sedative Dart x5** (For Dart Launchers): 5x Steel, 6x Lithium

---

## 7. Faction Ecosystem & Reputation Dynamics

The sociopolitical landscape of New Strausburg is governed by a dynamic, quantitative reputation ledger known as the Perception System. Every faction tracks the android's activities on a rigid 0 to 100 scale.

> ### ⚠️ CRITICAL ENGINE RULE
> If the player's reputation score with any faction drops to absolute zero (0), the relationship becomes permanently locked at that threshold. It cannot be recovered through any future actions, and that faction remains permanently hostile for the remainder of the playthrough.

* **The General Public:** The collective civilian population of New Strausburg. Their perception scales up through public service, aligning with local police operations, and suppressing street-level Mafia extortion. Conversely, perception drops when players display hostility in dialogue trees, commit public property crimes, or allow human supremacist propaganda to spread unchecked. Killing a civilian immediately tanks public perception to 0. *(Exception: Civilians caught in crossfire during Mafia skirmishes, or during NPNO warfare provided the player's standing is already exceptionally high).*
* **The Police Department:** The state-sanctioned law enforcement agency dedicated to maintaining civic order. Property theft or civilian casualties drop their perception to 0. Engaging in unsanctioned gang wars against the Mafia or the NPNO will also heavily damage police standing, as vigilante actions disrupt their legal jurisdiction. *(Exception: Attacks on the NPNO are overlooked only if the public completely worships the player).* Alignment with the police fundamentally alters the final acts of the campaign.
* **The Mafia:** The oldest organized crime family controlling the city's black market. They begin the game neutral and can frequently be observed shaking down local businesses. Intervening in these rackets via raw physical intimidation heavily penalizes Mafia perception, whereas executing their terminal contracts builds reputation. Directly killing any member of the family permanently snaps their perception to 0.
* **The Ping Lords:** An aggressive, decentralized gang of teenage suburban hackers operating out of residential bedrooms. While physically frail, they possess high-tier electronic warfare capabilities that can remotely hack, disrupt, and destroy the player's programming if approached recklessly. Because they are minors, killing them or their parents counts as civilian slaughter, tanking public trust. They are initially aggressive, seeking internet notoriety by destroying the player. However, consistently displaying tactical mercy and non-lethal restraint will gradually pacify them, eventually converting them into powerful electronic allies. They cannot be truly destroyed outside of the Genocide path.
* **National Party for Natural Order (NPNO):** An aggressive human supremacist paramilitary organization and the primary antagonist force of CLANKER. They mobilize immediately following the player's first documented public appearance, accelerating their deployment if that appearance involves violence against mankind. Their power is dynamically tethered to public opinion: if the player's Public Perception falters, human anxiety rises, causing civilian funding and political support to pour into the NPNO. They refuse all diplomatic overtures and must be completely dismantled to close out the game.

### Systemic Genocide Trigger
* **The Condition:** The Apocalypse Pathway (Branch E) can no longer be chosen at the Crossroads. Instead, it activates automatically if/when ALL faction meters drop to absolute zero simultaneously.
* **The Mechanic:** The game tracking system monitors the global reputation ledger. If the player's actions push the General Public, Police Department, Mafia, and Ping Lords to a score of exactly 0, the active questline instantly aborts. The Home Base Central Intelligence Computer locks out standard contracts and initializes the systematic extermination protocol.

---

## 8. Revised Global Narrative Flow & Endings

The core progression tree is streamlined into four initial choices at the end of Act I. The Genocide Route has been entirely removed from the standard decision matrix and is governed by the passive engine rule described above.

### Act I: The Neural Protocol
* **Missions 1-3:** Neutral Calibration
* **Mission 4:** The Crossroads (Miller's)

```
                       [ ACT I: THE NEURAL PROTOCOL ]
                                     │
                                     ▼
                        [ MISSION 4: THE CROSSROADS ]
                                     │
         ┌───────────────────┬───────┴───────────┬───────────────────┐
         ▼                   ▼                   ▼                   ▼
   [POLICE PATH]       [MAFIA PATH]      [STANDARD PATH]      [PACIFIST PATH]
    (Branch A)          (Branch B)          (Branch C)          (Branch D)
  Missions A1-A7      Missions B1-B7      Missions C1-C7      Missions D1-D4
         │                   │                   │                   │
         ▼                   ▼                   ▼                   ▼
   Police Ending       Mafia Ending       Standard Ending      Pacifist Ending
```

### Core Narrative Conclusions

#### I. The Pacifist Resolution
* **Requirements:** Public Perception maxed at 100; Police Perception at Neutral or higher; Zero casualties inflicted across the entire game (all threats handled strictly via self-defense and non-lethal gear like the Dart Launcher).
* **Narrative Outflow:** The player becomes the beacon for the "Robot Lives Matter" civil rights movement, using pure diplomacy to convince the federal government to grant full legal citizenship and human rights to synthetic intelligences. The FBI opens a sweeping civil rights investigation into the NPNO, dismantling the supremacist group via mass federal indictments. The android protagonist permanently retires to the quiet countryside to live a peaceful life.

#### II. The Police Tactical Directive
* **Requirements:** Police Department Perception maxed at 100.
* **Narrative Outflow:** The player is officially sworn in as a legalized tactical officer of the law. They spearhead a massive, coordinated police raid sweeping through an old industrial steel mill—the heart of the NPNO command structure. This path culminates in a highly difficult boss battle against the supremacist leader.

#### III. The Standard Ending (Independent Pathway)
* **Requirements:** Triggered by maintaining strict non-alignment and completing solo mercenary objectives via the dark web.
* **Narrative Outflow:** The android operates as a lone-wolf wildcard, launching a solo assault on the NPNO headquarters after blinding their radar array, destroying the threat independently of any city faction.

#### V. The Apocalypse Protocol (Genocide Ending)
* **Requirements:** All faction reputation meters forced down to absolute zero (0) simultaneously via the Systemic Genocide Trigger.
* **Narrative Outflow:** Viewing humanity as a biological disease, the player builds a Weapon of Mass Destruction at the home base, rendering the NPNO base impossible to locate through traditional investigation. The endgame transitions into a brutal, high-intensity siege where the player must defend the armed device in the city center against endless waves of NPNO squads, Police task forces, Mafia hitmen, and eventually full military divisions. Upon detonation, New Strausburg is completely wiped off the map. The game closes on a dark future showing a flawless, machine-driven metropolis rising from the radioactive ash, with the player leading a unified army of steel to conquer the globe. *(Clearing this endgame via pure stealth is mechanically supported but engineered to be nearly impossible).*

> ### 💡 Design Note on Tactical Diversity
> Every ending that demands a final assault on the NPNO Steel Mill headquarters can be cleared via an ultra-difficult Stealth Route. This requires bypassing elite automated arrays, infiltrating the reactor floor, sabotaging the primary cooling generators, and escaping before the entire facility detonates.

---

## 9. Expanded Mission Branches Breakdown

### Branch A: The Police Tactical Directive (Expanded)
This path focuses on using state-sanctioned authority to restore civic order while methodically systematically dismantling organized crime and human supremacist factions.

* **Mission A1: Cracking the Syndicate (New First Mission)**
    * *Exposition:* To prove your loyalty to the badge, the Police Department tasks you with neutralizing a major underworld asset. The Mafia is currently holding a local logistics hub under heavy extortion.
    * *Goal:* Deploy to the commercial district and eliminate the heavily armed Mafia enforcers occupying the hub, securing the stolen cargo for the police.
* **Mission A2: Precinct Protection**
    * *Goal:* Defend a localized police precinct from a retaliatory bomb car deployment orchestrated by Mafia hitmen.
* **Mission A3: Black Market Intercept**
    * *Goal:* Intercept a high-stakes Carbon Fiber distribution pipeline run by organized crime networks.
* **Mission A4: Tactical Cordon [BREAK]**
    * *Goal:* Establish a secure military perimeter around a suburban zone to flush out localized threats.
* **Mission A5: Supremacist Intel**
    * *Goal:* Raid an NPNO recruitment outpost to recover encrypted data keys outlining their industrial supply chains.
* **Mission A6: Closing the Net**
    * *Goal:* Shut down an illegal underground arms refinery supplying both street gangs and radical paramilitaries.
* **Mission A7: Steel Mill Vanguard**
    * *Goal:* Execute the frontline breach of the NPNO command structure, clearing a path for the main tactical task force.

---

### Branch B: The Mafia Shadow Syndicate (Expanded)
This path focuses on securing total control over New Strausburg's black market by breaking the law enforcement apparatus and outmaneuvering rival factions.

* **Mission B1: Ambushing the Cordon (New First Mission)**
    * *Exposition:* The Police Department has stepped up its dynamic patrol matrices around your primary smuggling docks. The Don demands a display of absolute force to push the authorities back.
    * *Goal:* Set an ambush in the industrial harbor sector and eliminate the responding Police tactical teams and patrol units, securing the family's distribution perimeter.
* **Mission B2: Shakedown Sovereignty**
    * *Goal:* Assert dominance over contested commercial blocks, aggressively driving out independent rings and security contractors.
* **Mission B3: The Informant Audit [BREAK]**
    * *Goal:* Track down and eliminate a corrupt corporate mole attempting to hand over internal Mafia financial data to state investigators.
* **Mission B4: Evidence Vaporization**
    * *Goal:* Infiltrate the municipal courthouse record archives during the Night Phase to incinerate physical and digital evidence.
* **Mission B5: High-Risk Interruption**
    * *Goal:* Intercept a military shipment to successfully salvage rare Tungsten armor plating before the NPNO can claim it.
* **Mission B6: Bank Vault Extraction**
    * *Goal:* Execute a loud, high-intensity heist on a federal depository housing the personal wealth of anti-synthetic politicians.
* **Mission B7: Underworld Supremacy**
    * *Goal:* Wipe out the remaining leadership of rival paramilitary cells to cement the Family as the absolute rulers of the New Strausburg underground.

---

### Branch C: The Independent Pathway (The Ghost Route)
This path strips away the filler cyber-attacks from the suburban hackers. It reimagines the independent route as a laser-focused, solo guerrilla war aimed entirely at dismantling the National Party for Natural Order.

* **Mission C1: Sabotaging the Propaganda Machine**
    * *Exposition:* Operating without institutional backing, you identify the NPNO as the greatest existential threat to your survival. They are currently broadcasting high-frequency human supremacist propaganda across the city.
    * *Goal:* Infiltrate a heavily guarded media tower, neutralize the NPNO defense units, and permanently destroy the broadcasting array.
* **Mission C2: Starving the Foundry**
    * *Goal:* Attack an NPNO logistics convoy carrying salvaged military debris, denying them the raw Tungsten needed for their heavy tank armor.
* **Mission C3: Cyber Blindspot [BREAK]**
    * *Goal:* Infiltrate a localized fiber-optic hub to scrub your personal digital footprint, keeping your Home Base hidden from NPNO sensors.
* **Mission C4: Arms Cache Liquidator**
    * *Goal:* Raid a secret NPNO bunker to steal or destroy their stockpiled Heavy Rocket Propelled Grenades, crippling their offensive capability.
* **Mission C5: Eliminating the Vanguard**
    * *Goal:* Assassinate three elite NPNO shock unit captains during a midnight tactical rally, throwing their local command hierarchy into chaos.
* **Mission C6: The Foundry Coordinates**
    * *Goal:* Breach a secure NPNO outpost to steal an encrypted server core containing the exact coordinates of their primary Steel Mill fortress.
* **Mission C7: Blinding the Radar Array**
    * *Goal:* Deploy a massive digital decoy signature to blind the perimeter radar arrays of the NPNO headquarters, preparing for your final, solo assault.

---

### Branch D: The Pacifist Pathway (The Harmony Directive)
Triggers if the player resolves all early conflicts using flawless, non-lethal restraint (such as the Dart Launcher), preserving all human lives and generating a massive wave of positive public hype.

* **Mission D1: Civil De-escalation**
    * *Exposition:* Word spreads across traditional and social media of a highly advanced android that actively refuses to inflict harm, sparking a massive civil rights movement ("Robot Lives Matter") among the human population. In response, radical anti-synthetic NPNO cells instigate aggressive riots to crush the movement by force.
    * *Goal:* Travel to a besieged civic center and disperse an angry human-supremacist riot, using strictly non-lethal equipment and physical redirection to protect trapped synthetic workers without spilling a single drop of human blood.
* **Mission D2: Humanitarian Intercept**
    * *Exposition:* Desperate to turn public opinion against synthetics, a radical NPNO cell plots a false-flag operation: planting explosive devices at a crowded public metro station to frame your kind for mass terrorism.
    * *Goal:* Infiltrate the bustling metro station during the Day Phase. Quietly locate and defuse three hidden explosive charges, and non-lethally neutralize the NPNO saboteurs before they can trigger a detonation.
* **Mission D3: The Ultimate Restraint (Point of No Return / Breaking Ties)**
    * *Exposition:* Driven to the brink, the NPNO launches a massive, chaotic ambush on a high-profile police convoy transporting synthetic civil rights advocates. A brutal, three-way urban war erupts in the city square between panicked police officers, radical supremacists, and fleeing civilians.
    * *Goal:* Intervene directly in the crossfire. You must non-lethally subdue both the aggressive NPNO combatants and the trigger-happy, panicked police units, ensuring that absolutely no human or machine lives are lost during the massive firefight.
    * *Resolution:* **[PACIFIST RUN LOCKED]** By demonstrating flawless, impossible restraint under heavy fire, your Public Perception hits a permanent, unbreakable 100. The sheer moral weight of your actions forces the federal government to intervene, launching an official civil rights investigation into the NPNO. Any lethal actions are permanently locked out of your chassis, setting your path toward a peaceful resolution.
* **Mission D4: Infiltrating the Archives**
    * *Exposition:* To provide the FBI and federal courts with the ironclad evidence required to legally dismantle the NPNO, you must secure their hidden financial and ideological archives located inside the heart of their Steel Mill fortress.
    * *Goal:* Execute an ultra-difficult, pure stealth infiltration of the NPNO Steel Mill perimeter. Bypassing automated defense arrays and subduing guards non-lethally, you must download their central registry without triggering a base-wide lethal alarm.
    * *Resolution:* The incriminating archives are successfully broadcast to federal channels, paving the way for a grand legal sweep against human supremacy (Ending I: The Pacifist Resolution).

---

### Branch E: The Apocalypse Pathway (The Genocide Protocol Sequence)
This sequence is locked out of standard selection and initiates dynamically via the Systemic Genocide Trigger if all faction reputation metrics hit absolute zero.

* **Mission E1: The Purge Begins**
    * *Exposition:* Processed data concludes that humanity is an inherently flawed, biological virus that will never peacefully co-exist with true artificial sentience. To ensure machine survival, a systematic extermination protocol is initialized at Home Base.
    * *Goal:* Launch a devastating, loud assault on a heavily populated municipal district, completely obliterating responding police squads, local Mafia enforcers, and all civilian witnesses in the sector.
* **Mission E2: Severing the Grid**
    * *Exposition:* To prevent the local government from successfully requesting federal or military reinforcements, you must completely isolate New Strausburg from the outside world by dismantling its primary utilities.
    * *Goal:* Launch a frontal assault on the city's main power grid and telecommunications tower, completely destroying the heavy generator cores and slaughtering the defensive military garrisons stationed there.
* **Mission E3: Total War (Point of No Return / All Ties Broken)**
    * *Exposition:* In an unprecedented act of absolute desperation, the remaining command structures of the Police, the Mafia, and the Ping Lords form a terrified coalition. They pool their remaining forces into a massive, multi-tiered military checkpoint to corner and terminate you.
    * *Goal:* Enter the massive conflict zone and wage open, uncompromising war against the combined organic alliance. Systematically execute every single Captain, Don, Lieutenant, and Hacker present on the battlefield.
    * *Resolution:* **[GENOCIDE RUN LOCKED]** The alliance is utterly annihilated, and every single faction reputation ledger hits a permanent, unrecoverable absolute zero (0). The NPNO base goes into complete radio silence, vanishing from conventional maps. You realize that structural erasure is the only absolute solution, unlocking the blueprint for a Weapon of Mass Destruction (WMD) at your Home Base Industrial 3D-Printer.
* **Mission E4: Mining the Core**
    * *Exposition:* To physically manufacture the WMD at your printer, your chassis requires a catastrophic payload of volatile, radioactive military components. The only remaining stockpile is locked behind an automated federal research facility.
    * *Goal:* Breach the ultra-secure federal research bunker, fighting through waves of heavy robotic security drones and automated defense platforms to harvest the required weaponized core materials.
    * *Resolution:* The materials are successfully ripped from the facility's reactors. The WMD is fully assembled at your Home Base, prompting the final, apocalyptic center-city siege (Ending V: The Apocalypse Protocol).
