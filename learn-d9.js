const D9=`
# BharatNet and Rural Connectivity (p.43)
- Two-thirds of Indians live in villages.
- Connecting them means laying lakhs of kilometres of fibre, putting towers on hilltops and cables under the sea.
- This chapter tells that story.
- Why rural connectivity matters: How Digital Bharat Nidhi funds rural telecom
- How BharatNet began and how it works
- The 4G Saturation Project The Amended BharatNet Programme: Undersea cables to India's islands
=
# Why connect every village? (p.43)
- Rural broadband improves access to education, healthcare, markets and public services .
- A farmer who checks weather forecasts, mandi prices and government schemes on a phone app shows how connectivity improves livelihoods.
- Students in villages can join online classes, use digital libraries and take skill courses.
- Rural connectivity is the main tool for closing the urban-rural digital divide .
- Telemedicine brings specialists to rural patients through video consultation.
- For a village health centre to start telemedicine, it needs a reliable internet connection, a device with a camera, and trained staff .
=
# Why connect every village? (p.43)
- The government tracks progress with rural tele-density , the number of telephone connections per 100 rural people.
- Engineers talk about last-mile connectivity : the final link from the network to the user's home or premises, often the hardest part to build.
F|The final link to the user's home is ___ connectivity|last-mile|backhaul|core|satellite
=
# BharatNet: fibre to every Gram Panchayat (p.43)
- BharatNet is the Government of India's flagship project to connect all Gram Panchayats (GPs) with high-speed broadband using optical fibre cable .
- It is recognised as one of the world's largest rural broadband projects.
- Started as: National Optical Fibre Network (NOFN) , launched in 2011 .
- Original target: About 2.5 lakh Gram Panchayats.
- Responsible department: Department of Telecommunications .
- Implementing company: First a special purpose vehicle, BBNL (Bharat Broadband Network Limited) .
M|Which is not one of the three A's?|Authentication|Availability|Accessibility|Affordability
=
# BharatNet: fibre to every Gram Panchayat (p.43)
- In 2022 , BBNL was merged into BSNL so the rollout could move faster.
- Funding: Digital Bharat Nidhi (formerly the Universal Service Obligation Fund).
- Where fibre is hard to lay: Some GPs are connected through satellite .
- Besides schools, BharatNet connectivity benefits Primary Health Centres (PHCs), Anganwadis, post offices and police stations , and powers e-governance, telemedicine and e-classrooms.
- BSNL executes large-scale rural fibre and router installation across India.
=
# Getting a BharatNet connection (p.44)
- Who can apply : rural households, government institutions such as schools, hospitals and Panchayat offices, and private enterprises in the Gram Panchayat area.
- On the BharatNet demand form, the applicant selects the State, District and Gram Panchayat .
- For a home fibre (FTTH) connection, installation is free ; only the monthly plan is charged.
- Status can be tracked with the mobile number or Demand ID.
- If internet reaches only the Panchayat office, it can be extended to nearby homes through FTTH connections and Wi-Fi hotspots .
N|Home FTTH installation under BharatNet is charged
=
# The Amended BharatNet Programme (p.44)
- In 2023 , the Union Cabinet approved the Amended BharatNet Programme , a bigger and faster upgrade of the village broadband network.
- Its main aim is to bring high-speed broadband to every village .
- It covers about 2.64 lakh Gram Panchayats , with demand-based connectivity to about 3.8 lakh more villages.
- BSNL works as the Project Management Agency .
- Older linear networks are being replaced by an IP-MPLS ring-based architecture .
- Through the BharatNet Udyami model, the target is 1.5 crore fibre connections inside rural homes.
F|Udyami target: ___ home fibre connections|1.5 crore|2.64 lakh|3.8 lakh|10 crore
=
# Why a ring? (p.44)
- In a straight line of cable, one cut disconnects every village beyond it.
- A ring topology forms a closed loop: if the cable is cut at one point, traffic automatically flows the other way round, with no downtime.
- Monitoring work status and router connectivity at village and block level ensures uptime, accountability and quick repair of faults.
- In rollout projects, a Project Implementation Agency (PIA) does the field work of installation and deployment.
- Fibre can also travel along power lines: Optical Ground Wire (OPGW) on electricity transmission towers lets telecom fibre use existing power routes.
M|Why a ring network?|A cut reroutes traffic|It uses no cable|It needs no power|It is wireless
P|OPGW=Fibre on power lines;PIA=Field installation;BSNL=Project management
=
# Paying for it: Digital Bharat Nidhi (p.44)
- Commercial operators naturally build where customers are many.
- Remote areas need public support.
- For years, this came from the Universal Service Obligation Fund (USOF) .
- The Telecommunications Act, 2023 replaced USOF with Digital Bharat Nidhi (DBN) , overseen by the Ministry of Communications .
- DBN mainly funds telecom connectivity in underserved, rural and remote areas , but it can also support research and development, pilots and new telecom technologies (Domain 10).
=
# The three a's of universal service (p.45)
- Availability : the same level of service everywhere, without geographic discrimination.
- Accessibility : non-discriminatory treatment on price, service and quality.
- Affordability : prices that do not keep people from using the service.
=
# 4G for every village (p.45)
- For 100% mobile coverage, the Cabinet approved the 4G Saturation Project on 27 July 2022 .
- It aims to bring 4G to villages with no mobile signal, originally about 24,680 uncovered villages .
- It is implemented by BSNL using the indigenous 4G technology stack and funded through USOF, now Digital Bharat Nidhi.
- How is a village checked?
- Engineers take about 20 signal samples at key spots such as the Anganwadi centre, Panchayat office, school and market.
- Under DBN projects, a village is treated as "covered" when more than 60% of these 4G samples are stronger than about −110 dBm .
F|A village is covered if over ___ of samples pass|60%|20%|95%|50%
=
# 4G for every village (p.45)
- How do engineers bring signal to a remote village?
- They first assess demand and terrain , then plan a suitable tower, small cell or backhaul solution.
- If a village tower has no fibre, it can use microwave radio backhaul or satellite backhaul.
- Connecting a tower to high-capacity fibre is the best way to improve broadband speed there.
=
# Connecting the islands (p.45)
- Cable Route Facts CANI: Chennai to the Andaman & Nicobar Islands
- About 2,300 km of undersea fibre, fully funded by USOF
- KLI Kochi to Lakshadweep: Undersea fibre bringing high-speed internet to the Lakshadweep islands
P|CANI=Chennai to Andaman;KLI=Kochi to Lakshadweep
=
# Key terms (p.45)
- GP Gram Panchayat NOFN: National Optical Fibre Network, BharatNet's original name (2011)
- BBNL: Bharat Broadband Network Limited, merged into BSNL in 2022
- USOF / DBN: Universal Service Obligation Fund / Digital Bharat Nidhi
- Ring topology: Closed loop that reroutes traffic if a cable is cut
- OPGW: Optical Ground Wire on power transmission lines
- CANI / KLI: Chennai–Andaman & Nicobar / Kochi–Lakshadweep cables
M|BharatNet's original name|NOFN|NBM|CBuD|NFAP
M|DBN replaced|USOF|TTDF|BBNL|NOFN
=
# Quick revision (p.46)
- BharatNet: fibre broadband to all Gram Panchayats ; began as NOFN in 2011 ; ~ 2.5 lakh GPs originally.
- BBNL merged into BSNL in 2022 ; DoT is responsible; funded by DBN .
- Amended BharatNet ( 2023 ): ~2.64 lakh GPs, ~3.8 lakh villages, IP-MPLS ring , BSNL as PMA, 1.5 crore home connections.
- 4G Saturation ( July 2022 ): ~ 24,680 villages, by BSNL with indigenous 4G.
- CANI: Chennai–Andaman, ~ 2,300 km , USOF funded.
- KLI: Kochi–Lakshadweep.
F|BBNL merged into BSNL in ___|2022|2011|2023|2016
`;
const D10=`
# Technologies (p.47)
- Artificial intelligence, connected things, the cloud, quantum keys: the technologies that ride on telecom networks, and the support India gives to people who invent them.
- How AI is used in telecom networks
- Blockchain, NFC, Li-Fi and quantum security
- IoT and machine-to-machine communication
- How TTDF funds Indian telecom R&D
- Cloud computing and edge computing
=
# Technologies (p.47)
- 5G Use Case Labs and student innovation
=
# Artificial intelligence (p.47)
- Artificial Intelligence (AI) is technology that enables machines to perform tasks that normally need human-like intelligence.
- In telecom, AI is used to:
- predict network faults : software that learns from past data can predict which tower is likely to fail next week (this is AI and machine learning );
- optimise traffic across the network;
- detect spam and fraud calls automatically, and weed out fake connections (DoT's ASTR tool, Domain 6).
- AI is also expected to be central to 6G networks.
M|DoT's tool against fake connections|ASTR|DigiLocker|UMANG|CEIR
=
# Artificial intelligence (p.47)
- Use AI responsibly: verify information it gives you, use it ethically for learning, and never use it to harm or bully others or to share someone's private data.
=
# The Internet of Things (p.47)
- The Internet of Things (IoT) means connecting physical devices to the internet so they can exchange data.
- A smartwatch that sends your heartbeat to your phone is an IoT device.
=
# On the farm in the city (p.47)
- Soil-moisture sensors send readings to a farmer's phone, so the field is watered only when needed.
- Telecom brings farmers real-time weather updates, mandi prices and soil advice.
- Connected sensors manage traffic signals and street lights.
- Smart city infrastructure relies heavily on robust 5G and IoT networks.
- Machine-to-Machine (M2M) communication is the automatic exchange of data between devices without direct human involvement, such as a smart electricity meter sending readings by itself.
- While ordinary mobile connections in India get 10-digit numbers, M2M SIM connections get 13-digit numbers .
F|M2M SIM numbers have ___ digits|13|10|15|12
=
# On the farm in the city (p.47)
- Drones using 5G can be remotely monitored and controlled reliably.
=
# Cloud and edge computing (p.48)
- Cloud computing means using computing resources and services over a network, usually the internet.
- When you back up phone photos to an online account and open them on a new phone, the photos were stored on remote servers , "the cloud".
- Edge computing means processing data closer to where it is generated or used , instead of sending everything to a faraway data centre.
- This reduces delay , which is why it is so useful for 5G.
=
# A worked example (p.48)
- A factory's robots get every instruction from a computer in a distant city, and they respond too slowly even on 5G.
- The round trip to the distant computer causes the delay.
- The fix is edge computing : process the data at or near the factory.
- The same idea lets a roadside camera detect an accident and change signals instantly.
M|Robots respond slowly to a distant computer. Fix|Edge computing|Cloud storage|Blockchain|Li-Fi
=
# More technologies to know (p.48)
- Blockchain: Secure, distributed record keeping.
- It is hard to cheat because every entry is linked to earlier ones and many computers hold copies .
- TRAI uses a blockchain-based system to fight spam (Domain 11).
- NFC: Near Field Communication : very short-range contactless communication, used for tap-to-pay.
- Li-Fi: Light Fidelity : wireless communication that uses visible light to carry data.
- QKD: Quantum Key Distribution : an ultra-secure method that uses quantum physics to detect any eavesdropping on encryption keys.
P|NFC=Tap to pay;Li-Fi=Visible light;QKD=Quantum keys;Blockchain=Linked records
=
# More technologies to know (p.48)
- C-DOT and Indian researchers have demonstrated it.
- Quantum communication aims at highly secure communication.
=
# Telecom Technology Development Fund (TTDF) (p.48)
- A small Indian technology company has a great idea for a telecom product but lacks money for research.
- This is exactly what the Telecom Technology Development Fund (TTDF) is for.
- It gives grants for telecom R&D to start-ups, MSMEs, academia and R&D institutions .
- TTDF is financed through Digital Bharat Nidhi (formerly USOF): 5% of the fund's collections are earmarked for it.
=
# 100 5G Use Case Labs (p.48)
- To grow India's 5G talent, 100 5G Use Case Labs were set up in higher educational institutions, announced in the Union Budget 2023–24 .
- Their principal objective is to train students and researchers in practical applications of 5G .
- For example, students could build a smart agriculture system with connected sensors monitoring soil.
F|5G labs were announced in Budget ___|2023–24|2021–22|2019–20|2025–26
=
# Innovation starts with a local problem (p.48)
- A school team designs a low-cost sensor that alerts villagers by phone when a river rises.
- That is innovation : using technology to solve a local problem.
- The Telecommunications Act, 2023 also allows regulatory sandboxes , where new technologies can be tested under relaxed rules (Domain 11).
=
# Key terms (p.49)
- AI / ML: Artificial Intelligence / Machine Learning
- IoT Internet of Things M2M: Machine to Machine; 13-digit numbers in India
- Edge computing: Processing data close to where it is created
- NFC / Li-Fi: Near Field Communication / Light Fidelity
- QKD Quantum Key Distribution TTDF: Telecom Technology Development Fund
=
# Quick revision (p.49)
- AI predicts faults, optimises traffic and detects spam; use AI responsibly.
- IoT connects things; M2M needs no human; M2M SIMs have 13-digit numbers.
- Edge computing reduces delay by processing nearby; cloud stores data on remote servers.
- TTDF: R&D grants for start-ups, MSMEs, academia; 5% of DBN collections.
- 100 5G Use Case Labs, announced in Budget 2023–24 .
F|TTDF gets ___ of DBN collections|5%|10%|1%|25%
`;
const D11=`
# Management (p.50)
- Invisible airwaves are among India's most valuable resources.
- Learn how spectrum is shared out, and how a 2023 law replaced rules written in the age of the telegraph.
- What spectrum is and who owns it
- The Telecommunications Act, 2023
- How spectrum is planned, auctioned and assigned
- Right of Way and cyber security rules • Policy milestones from 1999 to today
=
# Management (p.50)
- Low, mid and high bands and their trade-offs
- Licences, trusted sources and net neutrality
=
# Spectrum: a scarce national resource (p.50)
- In telecom, spectrum means the range of radio frequencies used for wireless communication.
- Only a limited range of frequencies is suitable, and two transmitters using the same frequency in the same place interfere with each other.
- That makes spectrum scarce and valuable .
- The Government of India is the sovereign owner of spectrum, and DoT manages it.
- The Government regulates spectrum to ensure orderly use of frequency bands and to minimise harmful interference.
- Without coordination, anyone transmitting on any frequency would cause chaos.
=
# Who does what (p.50)
- WPC Wing: The Wireless Planning and Coordination Wing of DoT plans and allocates radio frequencies and monitors wireless use.
- NFAP: The National Frequency Allocation Plan , prepared by the WPC Wing, is the framework that decides which bands serve which services.
- SACFA: The Standing Advisory Committee on Radio Frequency Allocation clears the height and location of towers, especially near airports.
- DoT: Conducts spectrum auctions and allocates spectrum to operators.
- DoT also issues the National Numbering Plan , which manages phone numbers and short codes.
P|WPC=Plans frequencies;NFAP=Band plan;SACFA=Tower clearance
=
# How operators get spectrum (p.50)
- Commercial mobile spectrum is assigned mainly through transparent online auctions .
- An operator that wins does not buy the airwaves forever: it buys the right to use that band for a fixed period, under stated conditions .
- Under the Telecommunications Act, 2023, spectrum is normally assigned by auction, except for uses listed in the First Schedule , which are assigned administratively (by the Government, without an auction).
- Satellite-based services such as GMPCS (Global Mobile Personal Communication by Satellite) are among these.
=
# Making the most of every hertz (p.51)
- Frequency reuse : cells far apart do not interfere much, so one operator can reuse the same frequency in non-adjacent cells across a city.
- Guard band : a small unused gap left between neighbouring bands so they do not disturb each other.
- Spectrum refarming : moving bands used by older technologies (2G/3G) to newer, more efficient ones (4G/5G).
- Spectrum sharing : two operators pool their holdings in the same band to improve efficiency and capacity.
M|Moving old bands to 4G/5G is|Refarming|Reuse|Sharing|Guard banding
=
# Licence-exempt bands (p.51)
- Home Wi-Fi uses licence-exempt bands that anyone may use without buying spectrum.
- Because they are open to everyone, they offer no protection from interference and limited range.
- That is why a hospital should not rely only on public Wi-Fi bands for a link that must never fail.
=
# Low, mid and high bands (p.51)
- Band Example in India Character Low band 700 MHz: Signals travel farther, so one tower covers a larger area.
- Ideal for rural coverage .
- Mid band 3.3–3.6 GHz (band n78 ): The key 5G "mid-band" after the 2022 auction: a balance of coverage and capacity.
- High band (mmWave) 26 GHz: Huge capacity but shorter range and weaker wall penetration .
- Lower frequencies generally cover longer distances; higher frequencies give higher data speeds over shorter distances.
- 4G LTE in India commonly uses Band 3 (1800 MHz), Band 5 (850 MHz) and Band 40 (2300 MHz) .
P|700 MHz=Rural coverage;n78=5G mid band;26 GHz=mmWave
=
# Low, mid and high bands (p.51)
- Enterprises can set up private 5G networks for their own use, called Captive Non-Public Networks (CNPN) .
=
# The Telecommunications Act, 2023 (p.51)
- For more than a century, Indian telecom was governed by laws written before mobile phones, the internet or satellites existed.
- A modern legal framework was needed.
- The Telecommunications Bill, 2023 was passed by Parliament on 20 and 21 December 2023 .
- Section 60 of the new Act repealed two old laws:
- 1. the Indian Telegraph Act, 1885 ; 2. the Indian Wireless Telegraphy Act, 1933 .
- The third law, the Telegraph Wires (Unlawful Possession) Act, 1950 , was repealed separately through the Repealing and Amending Act, 2023 .
N|Section 60 repealed the 1950 Act
=
# Key features (p.52)
- Telecommunication is defined as the transmission, emission or reception of any messages by wire, radio, optical or other electromagnetic means.
- Establishing a telecom network or providing services needs authorisation from the Central Government .
- New connections require verifiable biometric-based identification of the user.
- User protection : a Do Not Disturb register and a mechanism to report malware and specified spam messages.
- The Universal Service Obligation Fund is renamed Digital Bharat Nidhi (Domain 9).
- Regulatory sandboxes (Section 27) let new technologies, products or services be tested in a controlled environment to encourage innovation.
=
# Key features (p.52)
- Digital by Design : the Act is to be implemented through online, digital processes.
- An Adjudicating Officer decides breaches of authorisation terms and can impose penalties.
=
# Serious offences (p.52)
- Providing false information to get a SIM can lead to imprisonment of up to 3 years and/or a fine of up to ₹50 lakh .
- Tampering with a phone's IMEI is punishable, because criminals reprogram the IMEIs of stolen phones to escape tracking.
- Unauthorised interception of messages is a cognizable and non-bailable offence.
=
# Rules made under the Act (p.52)
- Right of Way (RoW) Rules, 2024: Right of Way is legal permission to lay fibre or install towers on public or private land.
- In force from 1 January 2025 , the rules standardise permissions, timelines and charges .
- Applications for public property go to the public entity that owns or manages it, through the online RoW portal .
- Before entering private land, the provider needs the owner's prior consent and an agreement .
- Telecom Cyber Security Rules, 2024
- Strengthen the cyber security framework for telecom networks.
=
# Rules made under the Act (p.52)
- A telecom entity must report a security incident to the Government within six hours of becoming aware of it.
- Digital Bharat Nidhi Rules: The rules for administering DBN came into force in August 2024 .
- A separate law, the TRAI Act, 1997 , set up TRAI.
- An amendment to the same Act in 2000 created TDSAT, so both bodies work under the TRAI Act.
F|Report a security incident within ___ hours|6|24|72|12
=
# Policy milestones (p.52)
- Year Reform 1999: National Telecom Policy 1999 moved operators from a rigid fixed licence fee to a revenue-sharing model, transforming the sector.
- 2002: International Long Distance (ILD) services opened to private players in April 2002 .
- Year Reform 2018: National Digital Communications Policy (NDCP) 2018 , with three missions: Connect India, Propel India, Secure India .
- TRAI's TCCCPR 2018 made operators register senders and message templates on a blockchain-based DLT system to fight spam.
- 2020: National Security Directive on Telecom Sector (NSDTS) introduced "trusted sources".
- 2021: Major reforms: AGR (Adjusted Gross Revenue) redefined to exclude non-telecom revenue; 100% FDI allowed under the automatic route; fully digital, paperless e-KYC for new SIMs.
O|Put in order|NTP revenue sharing;ILD opened;NDCP;NSDTS;Telecom Act
=
# Policy milestones (p.52)
- 2023: Telecommunications Act, 2023 .
=
# Licences and sharing (p.53)
- A telecom licence (now called authorisation) is needed to provide specified telecom services, not to own a phone.
- Some types:
- Unified Licence (UL) , including UL (VNO) for Virtual Network Operators, who resell services using another operator's network.
- ISP Category A : internet services throughout India.
- NLD (National Long Distance) and ILD (International Long Distance).
- IP-I (Infrastructure Provider Category-I) : provides towers, fibre and other infrastructure to service providers.
=
# Licences and sharing (p.53)
- Licences and registrations have been managed online through the Saral Sanchar portal.
- Infrastructure sharing , such as several operators on one tower, reduces deployment costs and the number of towers needed.
- DoT enforces strict compliance to ensure national security, consumer protection and orderly use of spectrum.
=
# Trusted sources (p.53)
- Under the NSDTS (2020) , operators must buy network equipment only from trusted sources .
- The designated authority that decides trusted sources is the National Cyber Security Coordinator (NCSC) .
- The Trusted Telecom Portal (TTP) supports this process.
- Trusted equipment reduces security risks in communication networks.
M|Who decides trusted sources?|National Cyber Security Coordinator|TRAI|TEC|TDSAT
=
# Net neutrality (p.53)
- Net neutrality means internet service providers should treat all data equally, without blocking, slowing down or charging extra for particular content.
M|Treating all data equally is|Net neutrality|Refarming|Portability|Roaming
=
# Key terms (p.53)
- WPC: Wireless Planning and Coordination Wing of DoT
- NFAP: National Frequency Allocation Plan
- SACFA: Standing Advisory Committee on Radio Frequency Allocation
- Guard band: Unused gap between neighbouring bands
- AGR Adjusted Gross Revenue RoW Right of Way CNPN: Captive Non-Public Network (private 5G)
- NSDTS: National Security Directive on Telecom Sector
=
# Quick revision (p.54)
- Spectrum is owned by the Government , managed by DoT ; WPC prepares the NFAP ; auctions give the right to use for a fixed period .
- 700 MHz = coverage; 3.3–3.6 GHz ( n78 ) = 5G mid-band; 26 GHz = mmWave capacity.
- Telecom Act 2023 passed 20–21 Dec 2023 ; Section 60 repealed the Acts of 1885 and 1933 (the 1950 Act was repealed separately); USOF → DBN; sandboxes in Section 27 .
- Cyber Security Rules 2024: report incidents within 6 hours .
- False info for SIM: up to 3 years / ₹50 lakh .
- NTP 1999: revenue sharing.
F|Sandboxes are in Section ___|27|60|66|43
=
# Quick revision (p.54)
- ILD opened 2002 .
- NDCP 2018: Connect, Propel, Secure India.
- 2021: AGR reform, 100% FDI.
`;
const D12=`
# Connectivity (p.55)
- When there is no tower and no cable, look up.
- Satellites carry TV to rooftops, guide farmers' tractors, connect remote bank branches and keep rescuers talking when disaster strikes.
- A short history of satellites: VSAT, satellite phones and disaster links
- How a communication satellite works
- Satellite navigation: GPS and NavIC
- Geostationary vs Low Earth Orbit
=
# Connectivity (p.55)
- Licences, IN-SPACe and the future
=
# A short history (p.55)
- The world's first artificial satellite, Sputnik 1 , was launched in 1957 .
- India's first satellite, Aryabhata , followed in 1975 .
- Today ISRO (Indian Space Research Organisation) builds and launches India's satellites, including communication satellites such as the GSAT series.
- India's long-standing civilian geostationary series, the INSAT / GSAT satellites, are used for communication, television, weather observation and remote-area connectivity.
F|Aryabhata was launched in ___|1975|1957|1969|1984
=
# How a communication satellite works (p.55)
- The main use of communication satellites is to carry signals for television, phone calls and the internet over long distances , and they also support weather forecasting and disaster warnings.
- 1: A ground station sends a signal up to the satellite.
- This is the uplink .
- 2: On board, a transponder receives the signal, amplifies it, changes its frequency and sends it back down.
- 3: The signal coming down to Earth is the downlink .
- Uplink and downlink use different frequencies so they do not interfere with each other.
O|Signal path|Ground station;Uplink;Transponder;Downlink;Dish
=
# How a communication satellite works (p.55)
- 4: A satellite dish (antenna) on the ground receives the signal.
- A simple satellite only relays signals.
- A regenerative payload goes further: it processes the signal on board, and may demodulate, switch or regenerate it.
=
# Geostationary Orbit (GEO) (p.55)
- A geostationary satellite orbits about 36,000 km (35,786 km) above the equator and completes one orbit in 24 hours , exactly the time the Earth takes to rotate once.
- So it appears to stay at one fixed point in the sky.
=
# Look at a dth dish (p.56)
- Why does a DTH dish on a roof stay pointed at one spot?
- Because it receives signals from a geostationary satellite that appears fixed in the sky, so the dish never needs to move.
- The catch is distance.
- A signal relayed by a GEO satellite travels about 36,000 km up and the same distance down, which adds noticeable delay (latency) .
=
# Low Earth Orbit (LEO) (p.56)
- LEO satellites orbit much closer to Earth , at roughly 500 to 2,000 km .
- Being close gives much lower latency and faster broadband.
- But each LEO satellite sees only a small area and moves quickly across the sky, so global internet coverage needs constellations of thousands of small satellites .
=
# Geo leo (p.56)
- Height About 36,000 km About 500–2,000 km Position in sky Appears fixed Moves quickly Delay Higher Much lower Satellites needed Few, each covers a huge area: Thousands, each covers a small area
- Typical use: TV broadcasting (DTH), weather, VSAT
- Satellite broadband constellations
M|LEO height|500–2,000 km|36,000 km|100–200 km|10,000 km
=
# Connecting the unconnected (p.56)
- VSAT (Very Small Aperture Terminal) : a small satellite dish that links, for example, a remote bank branch or ATM to the network.
- VSAT internet depends on satellites, unlike fibre or a wired landline.
- Satellite phones communicate directly through satellites, not nearby towers, so they work in remote areas without mobile coverage.
- Disaster response teams, rescue workers and emergency personnel use them.
- Disasters : when cyclones or floods damage towers and cables, satellite-based communication can restore links fastest.
- Remote islands and villages : where laying fibre is not immediately possible, satellites connect them to the mainland.
M|A remote ATM is often linked by|VSAT|FTTH|NFC|Li-Fi
=
# Connecting the unconnected (p.56)
- Some BharatNet Gram Panchayats are connected by satellite.
- Satellite communication constellations provide broadband and backhaul to remote or underserved areas.
=
# Satellite navigation (p.56)
- GPS (Global Positioning System) helps a smartphone determine its location and navigate.
- The general term for all satellite navigation systems is GNSS (Global Navigation Satellite System) .
=
# Did you know? (p.56)
- Trekking in a remote area with no mobile signal, you can still find your location.
- Your phone receives signals directly from navigation satellites ; this needs no SIM and no mobile data.
- Combined with mobile connectivity, GNSS lets companies track buses or delivery vehicles in real time, and lets a farmer's app show a tractor's exact position.
- NavIC is India's own regional navigation satellite system, operated by ISRO .
- It covers India and a region extending about 1,500 km beyond its borders, and is increasingly built into mobile phones.
F|NavIC reaches about ___ beyond India|1,500 km|500 km|3,000 km|36,000 km
=
# Rules and the future (p.57)
- DoT issues the GMPCS licence (Global Mobile Personal Communication by Satellite) for satellite-based mobile and broadband services.
- Under the Telecommunications Act, 2023, spectrum for such satellite services is assigned administratively , not by auction (Domain 11).
- IN-SPACe is the single-window autonomous agency under the Department of Space that promotes and authorises private sector space activities, including satellite communication.
- Non-Terrestrial Networks (NTN) in 5G-Advanced and 6G will integrate satellites, High-Altitude Platform Stations (HAPS) and drones with ground towers for seamless global coverage.
P|GMPCS=Satellite licence;IN-SPACe=Private space;HAPS=High altitude platform
=
# Key terms (p.57)
- GEO / LEO: Geostationary orbit (~36,000 km) / Low Earth Orbit (~500–2,000 km)
- Transponder: Receives, amplifies, shifts frequency and retransmits signals
- Uplink / Downlink: Ground to satellite / Satellite to ground
- VSAT Very Small Aperture Terminal GNSS / GPS: Global Navigation Satellite System / Global Positioning System
- NavIC: India's regional navigation system (ISRO)
- GMPCS: Global Mobile Personal Communication by Satellite
=
# Key terms (p.57)
- IN-SPACe: Single-window agency for private space activity
=
# Quick revision (p.57)
- Sputnik 1: 1957 .
- Aryabhata: 1975 .
- ISRO builds GSAT; INSAT/GSAT for communication, TV and weather.
- GEO ≈ 36,000 km , 24-hour orbit, appears fixed, more delay.
- LEO ≈ 500–2,000 km , low delay, needs thousands of satellites.
- VSAT links remote banks and ATMs; satellite phones need no towers.
P|GEO=Looks fixed;LEO=Low delay
=
# Quick revision (p.57)
- GPS works without SIM or data.
- NavIC (ISRO) covers India + 1,500 km .
- DoT issues GMPCS licences; IN-SPACe authorises private space activity.
`;
