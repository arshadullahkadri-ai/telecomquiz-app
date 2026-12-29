const D9=`
=
# Why connect villages
- Rural broadband helps education, health, markets, public services; farmers check weather, mandi prices, schemes
- Main tool against the urban-rural digital divide
- Telemedicine needs reliable internet, a camera device, trained staff
- Rural tele-density: connections per 100 rural people; last-mile: final link to the home, often hardest
F|The final link to the user's home is ___ connectivity|last-mile|backhaul|core|satellite
# BharatNet
- Connects all Gram Panchayats (GPs) with optical fibre broadband
- Began as National Optical Fibre Network (NOFN), 2011; about 2.5 lakh GPs; DoT responsible
- BBNL implemented it, merged into BSNL in 2022
- Funded by Digital Bharat Nidhi; some GPs use satellite
M|BharatNet's original name|NOFN|NBM|CBuD|NFAP
F|BBNL merged into BSNL in ___|2022|2011|2023|2016
=
# Getting a connection
- Also serves schools, PHCs, Anganwadis, post offices, police stations
- Rural homes, institutions and enterprises can apply: choose State, District, GP
- Home FTTH installation is free; pay the monthly plan; track by mobile number or Demand ID
- From Panchayat office, extend by FTTH and Wi-Fi hotspots
N|Home FTTH installation under BharatNet is charged
# Amended BharatNet (2023)
- About 2.64 lakh GPs, plus demand-based about 3.8 lakh villages; BSNL is Project Management Agency
- IP-MPLS ring replaces linear networks: a cut reroutes traffic
- BharatNet Udyami target: 1.5 crore rural home fibre connections
- PIA does field installation; monitoring ensures uptime; OPGW: fibre on power transmission towers
F|Udyami target: ___ home fibre connections|1.5 crore|2.64 lakh|3.8 lakh|10 crore
M|Why a ring network?|A cut reroutes traffic|It uses no cable|It needs no power|It is wireless
P|OPGW=Fibre on power lines;PIA=Field installation;BSNL=Project management
=
# Digital Bharat Nidhi
- USOF was replaced by DBN under the Telecommunications Act, 2023; Ministry of Communications
- Funds underserved, rural, remote areas; also R&D and pilots
- Three A's: Availability, Accessibility, Affordability
M|DBN replaced|USOF|TTDF|BBNL|NOFN
M|Which is not one of the three A's?|Authentication|Availability|Accessibility|Affordability
# 4G Saturation
- Approved 27 July 2022; about 24,680 uncovered villages; BSNL with indigenous 4G; USOF now DBN
- About 20 signal samples; covered if over 60% of 4G samples are stronger than about −110 dBm
- Assess demand and terrain; microwave or satellite backhaul; fibre gives best speed
F|A village is covered if over ___ of samples pass|60%|20%|95%|50%
# Islands
- CANI: Chennai to Andaman and Nicobar, about 2,300 km, fully USOF funded
- KLI: Kochi to Lakshadweep
P|CANI=Chennai to Andaman;KLI=Kochi to Lakshadweep
`;
const D10=`
=
# AI in telecom
- AI does tasks needing human-like intelligence; predicts tower faults (machine learning), optimises traffic, detects spam and fraud (ASTR)
- Central to 6G; verify what it says, never use it to harm or expose private data
M|DoT's tool against fake connections|ASTR|DigiLocker|UMANG|CEIR
# IoT and M2M
- IoT: devices connected to exchange data (smartwatch, soil sensors, traffic signals)
- M2M: automatic exchange without humans (smart meter); M2M SIM numbers have 13 digits, ordinary 10
- Smart cities rely on 5G and IoT; 5G drones can be remotely controlled
F|M2M SIM numbers have ___ digits|13|10|15|12
=
# Cloud and edge
- Cloud: computing over a network; photo backups sit on remote servers
- Edge: process near the source, cutting delay (factory robots, roadside cameras)
M|Robots respond slowly to a distant computer. Fix|Edge computing|Cloud storage|Blockchain|Li-Fi
# More technologies
- Blockchain: linked entries, many copies; TRAI uses it against spam
- NFC: very short range, tap-to-pay; Li-Fi: data by visible light
- QKD: quantum physics detects eavesdropping on keys; demonstrated by C-DOT and Indian researchers
P|NFC=Tap to pay;Li-Fi=Visible light;QKD=Quantum keys;Blockchain=Linked records
=
# Supporting innovation
- TTDF: R&D grants to start-ups, MSMEs, academia, R&D institutions; 5% of DBN collections
- 100 5G Use Case Labs, Union Budget 2023–24, to train students and researchers
- Innovation solves local problems (river-rise alert); the 2023 Act allows regulatory sandboxes
F|TTDF gets ___ of DBN collections|5%|10%|1%|25%
F|5G labs were announced in Budget ___|2023–24|2021–22|2019–20|2025–26
`;
const D11=`
=
# Spectrum
- Radio frequencies for wireless; scarce because same-frequency users interfere
- Government of India is owner; DoT manages
- WPC Wing plans frequencies and prepares NFAP; SACFA clears tower height and location
- DoT auctions spectrum and issues the National Numbering Plan
P|WPC=Plans frequencies;NFAP=Band plan;SACFA=Tower clearance
# Assignment and efficiency
- Auction gives right to use for a fixed period; First Schedule uses (e.g. GMPCS) are assigned administratively
- Frequency reuse in distant cells; guard band: gap between bands; refarming: 2G/3G to 4G/5G; sharing: operators pool
- Wi-Fi is licence-exempt: no interference protection
M|Moving old bands to 4G/5G is|Refarming|Reuse|Sharing|Guard banding
=
# Bands
- Low 700 MHz: wide, rural coverage; mid 3.3–3.6 GHz (n78): key 5G balance; high 26 GHz: capacity, short range
- 4G India: Band 3 (1800 MHz), Band 5 (850), Band 40 (2300)
- Private 5G: Captive Non-Public Network (CNPN)
P|700 MHz=Rural coverage;n78=5G mid band;26 GHz=mmWave
# Telecommunications Act, 2023
- Passed 20 and 21 December 2023; Section 60 repealed the 1885 Telegraph and 1933 Wireless Telegraphy Acts; the 1950 Telegraph Wires Act was repealed separately
- Telecom: messages by wire, radio, optical or electromagnetic means; authorisation from Central Government
- Biometric ID for new users, DND register, reporting of malware and spam
- USOF renamed DBN; sandboxes (Section 27); Digital by Design; Adjudicating Officer imposes penalties
F|Sandboxes are in Section ___|27|60|66|43
N|Section 60 repealed the 1950 Act
=
# Offences and rules
- False information for a SIM: up to 3 years and/or ₹50 lakh; IMEI tampering punishable; unlawful interception is cognizable, non-bailable
- RoW Rules 2024, from 1 January 2025: standard permissions; private land needs prior consent and agreement
- Cyber Security Rules 2024: report incidents within 6 hours; DBN Rules in force August 2024
- TRAI Act 1997 set up TRAI; its 2000 amendment created TDSAT
F|Report a security incident within ___ hours|6|24|72|12
# Policy milestones
- NTP 1999: fixed licence fee to revenue sharing; ILD opened April 2002
- NDCP 2018: Connect, Propel, Secure India; TCCCPR 2018: DLT against spam
- 2020 NSDTS: trusted sources; 2021: AGR excludes non-telecom revenue, 100% automatic FDI, e-KYC
O|Put in order|NTP revenue sharing;ILD opened;NDCP;NSDTS;Telecom Act
=
# Licences and neutrality
- Authorisation is for services, not owning phones: Unified Licence, VNO (resells), ISP-A (all India), NLD, ILD, IP-I (towers, fibre)
- Saral Sanchar portal; sharing towers cuts cost
- Trusted sources decided by National Cyber Security Coordinator; Trusted Telecom Portal
- Net neutrality: treat all data equally
M|Who decides trusted sources?|National Cyber Security Coordinator|TRAI|TEC|TDSAT
M|Treating all data equally is|Net neutrality|Refarming|Portability|Roaming
`;
const D12=`
=
# Satellite history
- Sputnik 1 (1957), first satellite; Aryabhata (1975), India's first
- ISRO builds GSAT; INSAT/GSAT: communication, TV, weather, remote links
F|Aryabhata was launched in ___|1975|1957|1969|1984
# How it works
- Uplink: ground to satellite; transponder amplifies and changes frequency; downlink: to Earth, on a different frequency
- A dish receives; regenerative payload also processes on board
O|Signal path|Ground station;Uplink;Transponder;Downlink;Dish
=
# Orbits
- GEO about 36,000 km (35,786) over equator, 24 hours, looks fixed (DTH dish), more delay, few satellites
- LEO about 500–2,000 km, low delay, moves fast, needs thousands
P|GEO=Looks fixed;LEO=Low delay
M|LEO height|500–2,000 km|36,000 km|100–200 km|10,000 km
# Connecting the unconnected
- VSAT: small dish for remote banks and ATMs; depends on satellites
- Satellite phones need no towers; used by rescuers; satellites restore links after disasters
- Satellites link islands, villages, some GPs; constellations give broadband and backhaul
M|A remote ATM is often linked by|VSAT|FTTH|NFC|Li-Fi
=
# Navigation
- GPS finds location without SIM or data; GNSS is the general term; used for vehicle and tractor tracking
- NavIC: India's regional system by ISRO, India plus about 1,500 km
F|NavIC reaches about ___ beyond India|1,500 km|500 km|3,000 km|36,000 km
# Rules and future
- DoT issues GMPCS licence; spectrum assigned administratively
- IN-SPACe (Department of Space): single window for private space activity
- NTN in 5G-Advanced and 6G: satellites, HAPS, drones
P|GMPCS=Satellite licence;IN-SPACe=Private space;HAPS=High altitude platform
`;
