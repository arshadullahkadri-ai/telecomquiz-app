const D4=`
=
# Achievements
- 2nd-largest telecom market; 2nd-most internet users after China
- Internet connections crossed 100 crore in 2025 (TRAI, June 2025); broadband crossed 100 crore in November 2025
- 5G rollout Oct 2022 to 2024 among the fastest; top phone maker and exporter; IMC is the flagship event; telecom boosts GDP and jobs
# Payments
- UPI, by NPCI; BHIM is a UPI app; a QR code holds merchant information
- *99#: UPI banking on basic phones without internet; PIN is only to pay, never to receive
M|UPI was developed by|NPCI|TRAI|RBI|C-DOT
F|UPI without internet: dial ___|*99#|*#06#|*401#|1930
# JAM
- Jan Dhan accounts, Aadhaar (UIDAI), Mobile: enables Direct Benefit Transfer
P|J=Jan Dhan;A=Aadhaar;M=Mobile
=
# PM-WANI
- Prime Minister Wi-Fi Access Network Interface, Cabinet approval December 2020
- PDO: local shop with hotspot, no licence or fee; PDOA: aggregates, authorisation and accounting; App Provider; Central Registry by C-DOT
P|PDO=Runs hotspot;PDOA=Aggregates;C-DOT=Central Registry
# Initiatives
- Call Before u Dig: alerts underground asset owners; Sanchar Mitra: students spread awareness; SACHET (NDMA): location alerts
- SWAYAM: free courses; DIKSHA: NCERT school platform; e-Sanjeevani: telemedicine
- India Stack: Aadhaar, UPI, DigiLocker as open digital infrastructure
M|Which involves students in awareness?|Sanchar Mitra|SACHET|CBuD|DIKSHA
P|SACHET=Disaster alerts;SWAYAM=Online courses;e-Sanjeevani=Telemedicine
`;
const D5=`
=
# IMEI
- 15 digits, identifies handset; dual SIM has two; *#06# shows it. IMSI (in SIM) identifies subscriber
- Smartphone: phone plus computing; eSIM: built in; airplane mode stops transmissions; hotspot shares internet
F|IMEI has ___ digits|15|10|13|12
# Lost phone
- Block SIM with operator, police complaint, block via CEIR on Sanchar Saathi, remote locate or erase, unblock if found
- Blacklisted IMEI is blocked; used phone: SMS KYM <IMEI> to 14422
O|Lost phone steps|Block SIM;Police complaint;Block via CEIR
=
# Apps
- Official stores only; check developer, reviews, permissions; update; antivirus and backups
- APK sideloading is risky: fake challan, invitation, scholarship files; game mods hide malware
M|A torch app asking for SMS and contacts is|A red flag|Normal|Required|Safe
# Passwords
- Mix upper, lower, numbers, symbols; unique; no name or phone number; brute force tries millions per second
- Biometric beats a simple PIN; OTP verifies; 2FA uses two factors; MFA best against takeover
- Thief can move your SIM to another phone for OTPs
- Encryption; end-to-end: only sender and receiver; https is secure; VPN encrypts
N|A name plus mobile number makes a strong password
=
# Public places
- Avoid banking on public Wi-Fi; juice jacking: tampered USB port; log out on shared computers; cyber hygiene
- Buy SIM from authorised shop, keep receipt, never lend it or sign blank forms
F|Data theft through a public USB port is ___|juice jacking|smishing|spoofing|sideloading
# Privacy
- Digital footprint; never share OTP, Aadhaar, bank details or live location; EXIF holds GPS and model
- Netiquette: mute in class, verify before sharing; cyberbullying: save evidence, report, tell an adult
# SAR and disposal
- SAR limit 1.6 W/kg over 1 gram; *#07#; panic: power button 3 times calls 112
- E-waste to authorised channels; back up, sign out, factory reset
F|India's SAR limit is ___ W/kg|1.6|2.0|10|1.0
F|Check SAR by dialling ___|*#07#|*#06#|*99#|112
`;
const D6=`
=
# Social engineering
- Signals: urgency, fear or greed, asking for OTP, PIN or money
- Phishing: fake messages/sites; smishing: SMS; vishing: voice; spoofing: fake trusted source; typosquatting: look-alike address
P|Smishing=SMS;Vishing=Voice call;Typosquatting=Look-alike address;Spoofing=Disguised source
# Scams
- Digital arrest is always fake; never click KYC or SIM-block links; report fake DoT calls on Chakshu
- 4G SIMs mostly work on 5G; SIM change only officially
- *401# forwards your calls; call merging leaks OTP; SIM swap: sudden network loss
- DoT and TRAI don't rent tower sites or issue NOCs
F|Dialling ___ plus a number forwards your calls|*401#|*99#|*#06#|1909
=
# AI and other traps
- AI voice cloning: use a family safe word; deepfakes; lottery, scholarship, investment, romance scams; never pay blackmail; avoid screen-sharing apps and key-press requests; lending your account makes a money mule
- To receive money never enter a PIN or scan QR
M|Defence against voice cloning|Family safe word|Louder speaker|VPN|Airplane mode
# Sanchar Saathi
- sancharsaathi.gov.in by DoT. Chakshu: suspected fraud within 30 days; TAFCOP: numbers in your name; CEIR: block phones; KYM; wireline ISP licence check
- Spoofed +91 international calls: 1963 or 1800-110-420
P|Chakshu=Report suspected fraud;TAFCOP=Numbers in your name;CEIR=Block lost phone;1963=Spoofed international call
=
# Behind the scenes
- ASTR: AI finds fake connections; DIP shares intelligence; FRI (DoT, May 2025): Medium, High, Very High risk, uses I4C and Chakshu data
- CLI spoofing blocked; genuine foreign calls show International Call; CNAP shows caller name; SIM boxes are illegal
F|FRI was introduced in May ___|2025|2023|2021|2022
# Reporting and spam
- 1930 cyber fraud (golden hour); cybercrime.gov.in (I4C, MHA); 112 emergency (police was 100); 1098 CHILDLINE; keep screenshots, transaction ID
- UCC: spam; DND (NCPR) via 1909 or TRAI app; telemarketers use 140 series; SMS endings -P, -S, -T, -G
F|Money lost online: call ___|1930|1909|1098|1963
P|1098=CHILDLINE;1909=DND;140=Telemarketers;-T=Transactional
=
# SIM and porting
- CAF with proof of identity and address; e-KYC; live face capture; DoT audits
- Limit 9 connections; 6 in J&K, Assam, North-East; never transfer SIM; false documents punishable; firms report new users; death: change of ownership; replacement needs KYC
- PORT to 1900 for UPC; postpaid clear dues; no porting 7 days after SIM swap; CANCEL within 24 hours; numbers reissued after 90 days
F|SIM limit in J&K, Assam, North-East|6|9|3|12
F|No porting for ___ days after SIM replacement|7|90|30|1
# Consumer rights
- Consumer Protection Act 2019: safety, informed, choose, heard, redressal, awareness; CCPA can order recalls; product liability needs no contract
- Complain to provider, then appellate; voice and SMS only vouchers; 28-day plans mean 13 recharges; Fair Usage Policy
N|Free unlimited data is a consumer right
=
# Laws
- IT Act 2000: 66C identity theft, 66D cheating by personation; 66A struck down 2015
- DPDP Act 2023: Data Principal (you), Data Fiduciary; under 18 needs parental consent, no tracking or targeted ads
M|Identity theft is Section|66C|66D|66A|27
# Agencies and attacks
- CERT-In (MeitY), 180-day logs (2022); Cyber Swachhta Kendra removes bots; I4C; NCIIPC: critical infrastructure; NCCS; CDRs and IPDRs
- Virus needs a host, worm spreads itself; trojan hides; ransomware locks; botnet; DDoS floods; zero-day unpatched; insider threat; cyberstalking, cyberbullying
- Firewall; least privilege; digital signature proves unchanged; certificate binds identity to public key
P|Worm=Spreads itself;Ransomware=Demands payment;DDoS=Floods service;Zero-day=No patch yet
`;
const D7=`
=
# 5G basics
- Launched 1 October 2022; non-ionising; peak 20 Gbps (IMT-2020), about 1 ms latency, 1 million devices per sq km
- Latency is delay; bandwidth is capacity
- eMBB: speed, video, AR/VR; URLLC: surgery, driverless; mMTC: massive sensors
P|eMBB=4K video;URLLC=Remote surgery;mMTC=Smart meters
F|5G peak rate is ___ Gbps|20|1|100|10
# Inside
- NR air interface; gNB base station; 5GC with Service-Based Architecture; control and user planes; 4G core is EPC
- NSA uses 4G core; SA uses 5G core; Jio first SA; VoLTE, VoNR
- MIMO, massive MIMO, beamforming, small vs macro cells, carrier aggregation (LTE-Advanced), RSRP
- mmWave 26 GHz: fast but short range; slow 5G means weak or crowded cell
M|Standalone 5G uses|5G Core|EPC|HLR|MSC
=
# Slicing and uses
- Network slicing: virtual networks on one network; health, farming drones, factories, vehicles
- 5G Testbed May 2022, DoT funded, 8 institutes led by IIT Madras; Bharat 5G portal; 100 use case labs
M|Testbed is led by|IIT Madras|IIT Delhi|IISc|C-DOT
# 6G
- Around 2030; Bharat 6G Vision 2023; Alliance aims 10% of global patents; AI, THz up to 1 Tbps, ISAC, Non-Terrestrial Networks
F|India aims for ___ of 6G patents|10%|5%|25%|50%
`;
const D8=`
=
# Self-reliance
- Atmanirbhar Bharat: jobs, fewer imports, security
- Make in India 2014; India 2nd-largest mobile producer; iPhones assembled here; local value addition; OEM
- PLI: incentive on sales; DLI: design; India Semiconductor Mission 2021; DSS: Design in India, Solve for India, Scale from India (IMC 2025)
F|Make in India began in ___|2014|2015|2021|2018
# Institutions
- C-DOT 1984, telecom R&D; ITI: first PSU after independence; TEC certifies; BIS: phones, chargers; TSDSI: standards body
- 5Gi: India's standard via TSDSI, accepted by ITU 2021, rural coverage
P|BIS=Chargers;TSDSI=Standards body;ITI=First PSU;5Gi=Rural 5G
=
# Indigenous 4G
- C-DOT core (EPC), Tejas Networks RAN, TCS integrator, BSNL rollout; software upgradable to 5G
- Swadeshi 4G: 27 September 2025, Jharsuguda, Odisha, over 97,500 towers
P|C-DOT=Core;Tejas=Radio network;TCS=Integrator;BSNL=Rollout
# Testing and openness
- MTCTE: mandatory testing before sale (ONT yes, fans no); Device Setu (ICDR): free IMEI certificates; Open RAN: mix vendors
M|Mixing vendors' radio parts is|Open RAN|MTCTE|Device Setu|PLI
`;
