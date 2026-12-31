// Domain 12, hand-written from booklet pages 55-57
const H12=`
=
# First satellites and ISRO (p.55)
- The world's first artificial satellite was Sputnik 1, launched in 1957. India's first, Aryabhata, followed in 1975.
- Today ISRO builds and launches India's satellites, including the GSAT communication series.
- INSAT / GSAT is India's long-standing civilian geostationary series, used for communication, television, weather observation and remote-area connectivity.
O|Arrange from earliest to latest|Sputnik 1 is launched;Aryabhata is launched;Today's ISRO-built GSAT series serves India
M|A student says India had the first satellite in space. Which satellite really was the world's first?|Sputnik 1|Aryabhata|GSAT|INSAT
M|Which of these is a job of the INSAT / GSAT satellites?|Weather observation and television|Laying undersea cables|Issuing satellite licences|Making mobile handsets
=
# The journey of a satellite signal (p.55)
- Communication satellites carry TV, phone calls and internet over long distances, and support weather forecasts and disaster warnings.
- UPLINK: a ground station sends the signal up to the satellite.
- TRANSPONDER: on board, it receives the signal, amplifies it, changes its frequency and sends it back.
- DOWNLINK: the signal coming down to Earth, received by a dish.
- Uplink and downlink use different frequencies so they do not interfere.
O|A cricket match is sent by satellite. Put the signal's journey in order|Ground station sends it up (uplink);Transponder amplifies it and changes frequency;It travels down (downlink);A dish receives it
M|A ground station in Delhi sends a signal up to a satellite. What is this leg called?|Uplink|Downlink|Backhaul|Handover
M|Why does the satellite send the signal down on a different frequency from the one it received?|So uplink and downlink do not interfere|So the signal travels faster than light|So no dish is needed|So the satellite can stay still
M|A signal reaching the satellite is very weak. Which on-board part strengthens it and sends it back?|Transponder|Router|Modem|Dish on the roof
# Relay or process? (p.55)
- A simple satellite only relays signals.
- A regenerative payload goes further: it processes the signal on board and may demodulate, switch or regenerate it.
M|A satellite demodulates and switches signals on board instead of only relaying them. It carries a|Regenerative payload|Guard band|Simple relay|Ground station
=
# Geostationary orbit, GEO (p.55-56)
- A GEO satellite orbits about 36,000 km (35,786 km) above the equator and takes 24 hours per orbit, the same as Earth's rotation.
- So it appears fixed in the sky. That is why a DTH dish never needs to move.
- The catch: the signal travels about 36,000 km up and the same down, adding noticeable delay (latency).
M|Why can a DTH dish on a roof stay pointed at one spot?|The GEO satellite's 24-hour orbit makes it appear fixed|The satellite is tied to a ground station|The dish follows the satellite by itself|LEO satellites stop over India
M|A video call through a GEO satellite has a noticeable lag. The best explanation is|The signal travels about 36,000 km up and again down|GEO satellites move too fast|The dish is too small to hear|Uplink and downlink share one frequency
N|A geostationary satellite orbits above the North Pole
# Low Earth orbit, LEO (p.56)
- LEO satellites orbit at roughly 500 to 2,000 km: much lower delay and faster broadband.
- But each sees only a small area and moves quickly, so global coverage needs constellations of thousands of small satellites.
P|About 36,000 km=GEO height;500 to 2,000 km=LEO height;Appears fixed=GEO in the sky;Needs thousands=LEO constellation
M|A company wants low-delay satellite internet worldwide. What must it accept?|It needs thousands of LEO satellites|It needs only three LEO satellites|Its satellites will appear fixed|Delay will be higher than GEO
=
# VSAT and satellite phones (p.56)
- VSAT (Very Small Aperture Terminal): a small satellite dish linking, for example, a remote bank branch or ATM. It depends on satellites, unlike fibre or a landline.
- Satellite phones talk directly through satellites, not towers, so they work without mobile coverage. Rescue and disaster teams use them.
M|A bank needs to connect an ATM in a remote valley with no fibre. The suitable choice is|VSAT|FTTH|NFC|Li-Fi
M|Why does a satellite phone work on a mountain with no mobile signal?|It talks to satellites, not nearby towers|It has a stronger battery|It uses Wi-Fi calling|It borrows another operator's tower
# Disasters and remote places (p.56)
- When cyclones or floods damage towers and cables, satellite communication can restore links fastest.
- Where fibre is not immediately possible, satellites connect islands and villages, including some BharatNet Gram Panchayats.
- Satellite constellations provide broadband and backhaul to remote or underserved areas.
M|A flood has destroyed towers and cut cables. What can usually restore links fastest?|Satellite communication|Laying new fibre|Building new towers|Sending SMS
Y|Some BharatNet Gram Panchayats are connected by satellite
=
# GPS and GNSS (p.56-57)
- GPS (Global Positioning System) helps a phone find its location and navigate. GNSS is the general term for all satellite navigation systems.
- The phone receives signals directly from navigation satellites, so location works with no SIM and no mobile data.
- With mobile connectivity, GNSS tracks buses and delivery vehicles live and shows a farmer's tractor position.
M|A trekker has no SIM signal or data. Can the phone still find its location?|Yes, it receives signals directly from navigation satellites|No, a tower is always needed|Only with Wi-Fi|Only after a satellite phone call
M|Which is the general term that includes GPS and other systems?|GNSS|VSAT|GMPCS|NTN
# NavIC (p.57)
- NavIC is India's own regional navigation satellite system, run by ISRO.
- It covers India and about 1,500 km beyond its borders, and is increasingly built into phones.
M|A boat is 1,000 km beyond India's border. Which Indian system can still help it navigate?|NavIC|BharatNet|INSAT TV|CEIR
N|NavIC is a global system covering the whole Earth
=
# Rules (p.57)
- DoT issues the GMPCS licence (Global Mobile Personal Communication by Satellite) for satellite mobile and broadband services.
- Under the Telecommunications Act, 2023, spectrum for these services is assigned administratively, not by auction.
- IN-SPACe, under the Department of Space, is the single-window autonomous agency that promotes and authorises private space activity.
M|A firm wants to offer satellite broadband to users. Which licence does DoT issue for this?|GMPCS|ILD|IP-I|VNO
M|A private start-up wants authorisation to launch a space activity. It should approach|IN-SPACe|TRAI|TDSAT|TEC
N|Under the 2023 Act, satellite service spectrum must be auctioned
# The future: NTN (p.57)
- Non-Terrestrial Networks (NTN) in 5G-Advanced and 6G will join satellites, High-Altitude Platform Stations (HAPS) and drones with ground towers for seamless global coverage.
M|What is the aim of Non-Terrestrial Networks?|Seamless coverage by joining sky platforms with ground towers|Replacing all ground towers|Ending satellite licences|Connecting only undersea cables
`;
