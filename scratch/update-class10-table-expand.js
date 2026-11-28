const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const vm = require('vm');

const notesDataPath = path.join(__dirname, '..', 'js', 'notes-data.js');
const rawCode = fs.readFileSync(notesDataPath, 'utf8');

const ctx = {};
vm.runInNewContext(rawCode + '; result = notesData;', ctx);
const allNotes = ctx.result;

function hashObj(obj) {
  return crypto.createHash('sha256').update(JSON.stringify(obj)).digest('hex');
}

const beforeHashes = {
  class6: hashObj(allNotes.class6),
  class7: hashObj(allNotes.class7),
  class8: hashObj(allNotes.class8),
  class9: hashObj(allNotes.class9),
  ch2: hashObj(allNotes.class10.computerScience[1]),
  ch3: hashObj(allNotes.class10.computerScience[2]),
  ch4: hashObj(allNotes.class10.computerScience[3]),
  ch5: hashObj(allNotes.class10.computerScience[4]),
};

console.log('Calculating before-hashes...');

const ch1 = allNotes.class10.computerScience[0];
const preservedTopics = ch1.topics.slice(0, 12);

// Re-engineered Topic 13 with an expansive, dedicated high-legibility table for Short Answer questions and full-width QA Cards for Long Answer questions
const solvedExerciseTopic = {
  title: "Textbook Exercise Solutions &amp; Review Questions &mdash; Chapter 1",
  content: `
      <div class="callout callout-tryit">
        <div class="callout-title">📝 COMPLETE TEXTBOOK EXERCISE SOLUTIONS &mdash; CHAPTER 1</div>
        <p>Comprehensive and fully solved textbook exercises for <strong>Chapter 1: Computer Network and Communication</strong> (Innovative Computer Science Book 10, Pages 57&ndash;60). Contains all 24 Multiple Choice Questions (a&ndash;x), 10 Full Forms (a&ndash;j), 19 Short Answer Questions (a&ndash;s), and 8 Analytical Long Answer Questions (a&ndash;h) formatted with enhanced readable typography and expansive structured tables.</p>
      </div>

      <!-- 1. CHOOSE THE CORRECT ANSWER -->
      <h3>1. Choose the Correct Answer (MCQs):</h3>
      <div class="step-card-grid">

        <div class="step-card">
          <span class="step-badge">a</span>
          <span><strong>When two people are far apart, they use ...... for instant communication.</strong><br>
          i. radios &nbsp;&nbsp; ii. televisions &nbsp;&nbsp; iii. smartphones &nbsp;&nbsp; iv. All of the above<br>
          <strong style="color: var(--primary);">Answer: iii. smartphones</strong><br>
          <em>(Reason: Radios and televisions are one-way broadcast media (simplex), whereas smartphones allow instant two-way interpersonal communication through voice, video, and text messages).</em></span>
        </div>

        <div class="step-card">
          <span class="step-badge">b</span>
          <span><strong>Which statement is not true?</strong><br>
          i. People in the same room usually communicate face-to-face.<br>
          ii. Telecommunication refers to the exchanging of data over long distance using electrical signals or electromagnetic waves.<br>
          iii. Telecommunication means the communication that is done through telephones or smartphones only.<br>
          iv. Computers and the Internet enable people to communicate at far distances.<br>
          <strong style="color: var(--primary);">Answer: iii. Telecommunication means the communication that is done through telephones or smartphones only.</strong><br>
          <em>(Reason: Telecommunication encompasses diverse communication systems including radio, television broadcasting, satellites, optical networks, telegraphs, and computer networks, not just phones).</em></span>
        </div>

        <div class="step-card">
          <span class="step-badge">c</span>
          <span><strong>Communication over long distances using electrical signals or electromagnetic waves is known as ............</strong><br>
          i. Networking &nbsp;&nbsp; ii. Broadcasting &nbsp;&nbsp; iii. Telecommunication &nbsp;&nbsp; iv. Internet<br>
          <strong style="color: var(--primary);">Answer: iii. Telecommunication</strong><br>
          <em>(Reason: Telecommunication is derived from &ldquo;tele&rdquo; (far) and &ldquo;communicare&rdquo; (to share), formally defined as transmitting data over long distances via electrical or electromagnetic signals).</em></span>
        </div>

        <div class="step-card">
          <span class="step-badge">d</span>
          <span><strong>Computers on the network can ..........</strong><br>
          i. share hardware &nbsp;&nbsp; ii. share data &nbsp;&nbsp; iii. communicate &nbsp;&nbsp; iv. All of the above<br>
          <strong style="color: var(--primary);">Answer: iv. All of the above</strong><br>
          <em>(Reason: Computer networks enable resource sharing including hardware like printers/scanners, data files, software licenses, as well as electronic messaging).</em></span>
        </div>

        <div class="step-card">
          <span class="step-badge">e</span>
          <span><strong>The ......... refers to the maximum amount of data that can be transferred per second across a network.</strong><br>
          i. Broadband &nbsp;&nbsp; ii. narrowband &nbsp;&nbsp; iii. bandwidth &nbsp;&nbsp; iv. throughput<br>
          <strong style="color: var(--primary);">Answer: iii. bandwidth</strong><br>
          <em>(Reason: Bandwidth represents the maximum theoretical data-carrying capacity of a network channel per second).</em></span>
        </div>

        <div class="step-card">
          <span class="step-badge">f</span>
          <span><strong>The bandwidth of a computer network is measured in .........</strong><br>
          i. Hertz &nbsp;&nbsp; ii. Cycle per second &nbsp;&nbsp; iii. Bits per second &nbsp;&nbsp; iv. Packets per second<br>
          <strong style="color: var(--primary);">Answer: iii. Bits per second</strong><br>
          <em>(Reason: In digital computer networks, bandwidth is quantified in bits per second (bps) or multiples like Kbps, Mbps, and Gbps).</em></span>
        </div>

        <div class="step-card">
          <span class="step-badge">g</span>
          <span><strong>Network throughput refers to .......</strong><br>
          i. actually data transferred per second. &nbsp;&nbsp; ii. maximum capacity of a network.<br>
          iii. frequency of radio waves. &nbsp;&nbsp; iv. size of data packet.<br>
          <strong style="color: var(--primary);">Answer: i. actually data transferred per second.</strong><br>
          <em>(Reason: Throughput is the actual volume of data successfully transmitted and received from source to destination per unit of time).</em></span>
        </div>

        <div class="step-card">
          <span class="step-badge">h</span>
          <span><strong>Which mobile network generation provides the highest data speed?</strong><br>
          i. 3G &nbsp;&nbsp; ii. 4G &nbsp;&nbsp; iii. 5G &nbsp;&nbsp; iv. 2G<br>
          <strong style="color: var(--primary);">Answer: iii. 5G</strong><br>
          <em>(Reason: 5G provides peak data rates up to 20 Gbps with 1&ndash;4 ms latency, significantly faster than 4G (up to 1 Gbps) and 3G (up to 42 Mbps)).</em></span>
        </div>

        <div class="step-card">
          <span class="step-badge">i</span>
          <span><strong>A small part of a data that is to be transferred from a node to another on the network is .........</strong><br>
          i. chunk &nbsp;&nbsp; ii. datagrams &nbsp;&nbsp; iii. data packet &nbsp;&nbsp; iv. frequency<br>
          <strong style="color: var(--primary);">Answer: iii. data packet</strong><br>
          <em>(Reason: Large files and messages are divided into small, manageable units called data packets for transmission over packet-switching networks).</em></span>
        </div>

        <div class="step-card">
          <span class="step-badge">j</span>
          <span><strong>Which part of a data packet contains sender and receiver address?</strong><br>
          i. Payload &nbsp;&nbsp; ii. Trailer &nbsp;&nbsp; iii. Header &nbsp;&nbsp; iv. Body<br>
          <strong style="color: var(--primary);">Answer: iii. Header</strong><br>
          <em>(Reason: The packet header contains essential routing metadata including the source IP address, destination IP address, packet sequence number, and checksum).</em></span>
        </div>

        <div class="step-card">
          <span class="step-badge">k</span>
          <span><strong>Which of the following is wired communication channel?</strong><br>
          i. Radio wave &nbsp;&nbsp; ii. Microwave &nbsp;&nbsp; iii. Infrared &nbsp;&nbsp; iv. STP<br>
          <strong style="color: var(--primary);">Answer: iv. STP</strong><br>
          <em>(Reason: STP (Shielded Twisted Pair) is a guided physical copper cable, whereas radio waves, microwaves, and infrared are wireless unguided media).</em></span>
        </div>

        <div class="step-card">
          <span class="step-badge">l</span>
          <span><strong>Which communication channel passes light signals instead of electric signals?</strong><br>
          i. UTP &nbsp;&nbsp; ii. STP &nbsp;&nbsp; iii. Coaxial cable &nbsp;&nbsp; iv. Fiber optic cable<br>
          <strong style="color: var(--primary);">Answer: iv. Fiber optic cable</strong><br>
          <em>(Reason: Fiber optic cables transmit modulated pulses of light (photons) through microscopic silica glass strands based on Total Internal Reflection).</em></span>
        </div>

        <div class="step-card">
          <span class="step-badge">m</span>
          <span><strong>Which is not the guided medium?</strong><br>
          i. UTP &nbsp;&nbsp; ii. STP &nbsp;&nbsp; iii. Radio wave &nbsp;&nbsp; iv. Fiber optic cable<br>
          <strong style="color: var(--primary);">Answer: iii. Radio wave</strong><br>
          <em>(Reason: Radio waves propagate freely through the air/vacuum and are classified as an unguided (wireless) transmission medium).</em></span>
        </div>

        <div class="step-card">
          <span class="step-badge">n</span>
          <span><strong>............. is a wireless technology that can be used for exchanging data over short distances.</strong><br>
          i. Wi-Fi &nbsp;&nbsp; ii. Li-Fi &nbsp;&nbsp; iii. Bluetooth &nbsp;&nbsp; iv. Infrared<br>
          <strong style="color: var(--primary);">Answer: iii. Bluetooth</strong><br>
          <em>(Reason: Bluetooth is specifically engineered for short-range personal wireless communication within a 10-meter radius using 2.4 GHz radio waves).</em></span>
        </div>

        <div class="step-card">
          <span class="step-badge">o</span>
          <span><strong>FASTag is an application of .......?</strong><br>
          i. Bluetooth &nbsp;&nbsp; ii. Wi-Fi &nbsp;&nbsp; iii. RFID &nbsp;&nbsp; iv. IRD<br>
          <strong style="color: var(--primary);">Answer: iii. RFID</strong><br>
          <em>(Reason: FASTag employs Radio Frequency Identification (RFID) technology to facilitate automated, contactless toll payments at highway toll plazas).</em></span>
        </div>

        <div class="step-card">
          <span class="step-badge">p</span>
          <span><strong>Which is just a multiport repeater?</strong><br>
          i. Switch &nbsp;&nbsp; ii. Repeater &nbsp;&nbsp; iii. Hub &nbsp;&nbsp; iv. Bridge<br>
          <strong style="color: var(--primary);">Answer: iii. Hub</strong><br>
          <em>(Reason: A network hub operates at Layer 1 and functions as a multiport repeater, broadcasting all incoming electrical signals to every connected port).</em></span>
        </div>

        <div class="step-card">
          <span class="step-badge">q</span>
          <span><strong>Which of the following device is used to amplify signals?</strong><br>
          i. Router &nbsp;&nbsp; ii. Repeater &nbsp;&nbsp; iii. Switch &nbsp;&nbsp; iv. Bridge<br>
          <strong style="color: var(--primary);">Answer: ii. Repeater</strong><br>
          <em>(Reason: A repeater regenerates and amplifies attenuated, weakened electrical or optical signals to extend transmission distance over cables).</em></span>
        </div>

        <div class="step-card">
          <span class="step-badge">r</span>
          <span><strong>.............. is a network topology where all nodes are connected to a common cable in the linear format.</strong><br>
          i. HYBRID &nbsp;&nbsp; ii. BUS &nbsp;&nbsp; iii. RING &nbsp;&nbsp; iv. STAR<br>
          <strong style="color: var(--primary);">Answer: ii. BUS</strong><br>
          <em>(Reason: In a bus topology, all workstations and devices connect linearly along a single shared continuous backbone cable with terminators at both ends).</em></span>
        </div>

        <div class="step-card">
          <span class="step-badge">s</span>
          <span><strong>In which topology all the nodes are individually connected to a network switch or network hub?</strong><br>
          i. BUS &nbsp;&nbsp; ii. RING &nbsp;&nbsp; iii. STAR &nbsp;&nbsp; iv. HYBRID<br>
          <strong style="color: var(--primary);">Answer: iii. STAR</strong><br>
          <em>(Reason: In a star topology, each workstation has a dedicated point-to-point cable connection linking directly to a central switch or hub).</em></span>
        </div>

        <div class="step-card">
          <span class="step-badge">t</span>
          <span><strong>There is a group of 25 interconnected computers in a room. What kind of network is this?</strong><br>
          i. LAN &nbsp;&nbsp; ii. MAN &nbsp;&nbsp; iii. PAN &nbsp;&nbsp; iv. WAN<br>
          <strong style="color: var(--primary);">Answer: i. LAN</strong><br>
          <em>(Reason: A network of computers interconnected within a single room, lab, or office constitutes a Local Area Network (LAN)).</em></span>
        </div>

        <div class="step-card">
          <span class="step-badge">u</span>
          <span><strong>A computer network within a room or building is .............</strong><br>
          i. PAN &nbsp;&nbsp; ii. LAN &nbsp;&nbsp; iii. MAN &nbsp;&nbsp; iv. WAN<br>
          <strong style="color: var(--primary);">Answer: ii. LAN</strong><br>
          <em>(Reason: Local Area Networks (LAN) are confined to a localized physical perimeter such as a room, building, or school campus).</em></span>
        </div>

        <div class="step-card">
          <span class="step-badge">v</span>
          <span><strong>.............. is a networking architecture where all rights are with only a server computer.</strong><br>
          i. Peer-to-peer &nbsp;&nbsp; ii. Client-Server &nbsp;&nbsp; iii. Hybrid &nbsp;&nbsp; iv. Cloud-based<br>
          <strong style="color: var(--primary);">Answer: ii. Client-Server</strong><br>
          <em>(Reason: In a centralized client-server architecture, administrative rights, security policies, and resource control reside exclusively on the server computer).</em></span>
        </div>

        <div class="step-card">
          <span class="step-badge">w</span>
          <span><strong>What is the main difference between client server and peer to peer network topology?</strong><br>
          i. In client-server network, each computer can work as a client and a server<br>
          ii. In peer-to-peer, all computers can shared data directly with another.<br>
          iii. In client-server, there must be a router.<br>
          iv. In peer-to-peer, network all computers are server.<br>
          <strong style="color: var(--primary);">Answer: ii. In peer-to-peer, all computers can shared data directly with another.</strong><br>
          <em>(Reason: In a peer-to-peer model, every connected node has equal rights and can share files, data, and peripherals directly with any other peer without a central server).</em></span>
        </div>

        <div class="step-card">
          <span class="step-badge">x</span>
          <span><strong>IPv4 addressing uses ............. bits IP addresses.</strong><br>
          i. 16 &nbsp;&nbsp; ii. 32 &nbsp;&nbsp; iii. 64 &nbsp;&nbsp; iv. 128<br>
          <strong style="color: var(--primary);">Answer: ii. 32</strong><br>
          <em>(Reason: IPv4 uses 32-bit addresses formatted into 4 decimal octets separated by dots (e.g., 192.168.1.1); IPv6 uses 128 bits).</em></span>
        </div>

      </div>

      <!-- 2. WRITE THE FULL FORMS -->
      <h3>2. Write the Full Forms of the Following:</h3>
      <div class="step-card-grid">
        <div class="step-card"><span class="step-badge">a</span><span><strong>bps:</strong> Bits Per Second</span></div>
        <div class="step-card"><span class="step-badge">b</span><span><strong>pps:</strong> Packets Per Second</span></div>
        <div class="step-card"><span class="step-badge">c</span><span><strong>Wi-Fi:</strong> Wireless Fidelity</span></div>
        <div class="step-card"><span class="step-badge">d</span><span><strong>UTP:</strong> Unshielded Twisted Pair</span></div>
        <div class="step-card"><span class="step-badge">e</span><span><strong>PAN:</strong> Personal Area Network</span></div>
        <div class="step-card"><span class="step-badge">f</span><span><strong>LAN:</strong> Local Area Network</span></div>
        <div class="step-card"><span class="step-badge">g</span><span><strong>RFID:</strong> Radio Frequency Identification</span></div>
        <div class="step-card"><span class="step-badge">h</span><span><strong>RJ-45:</strong> Registered Jack 45</span></div>
        <div class="step-card"><span class="step-badge">i</span><span><strong>MAN:</strong> Metropolitan Area Network</span></div>
        <div class="step-card"><span class="step-badge">j</span><span><strong>WAN:</strong> Wide Area Network</span></div>
      </div>

      <!-- 3. WRITE SHORT ANSWER (EXPANDED DEDICATED STRUCTURED TABLE) -->
      <h3>3. Write Short Answer to the Following Questions:</h3>
      <div class="table-responsive educational-table-wrapper" style="width: 100%; margin: 1.8rem 0;">
        <table class="notes-table educational-structured-table" style="width: 100%; table-layout: auto;">
          <thead>
            <tr>
              <th style="width: 60px; min-width: 50px; text-align: center;">Q.N.</th>
              <th style="width: 28%; min-width: 200px;">Question</th>
              <th style="width: 68%;">Complete Answer &amp; Explanation</th>
            </tr>
          </thead>
          <tbody>

            <tr>
              <td class="col-step" style="text-align: center;"><span class="table-step-badge">a</span></td>
              <td class="col-concept" style="font-weight: 700; color: var(--text); font-size: 1rem;">Define bandwidth and throughput.</td>
              <td class="col-desc" style="font-size: 1rem; line-height: 1.75; color: var(--text);">
                <p><strong>&bull; Bandwidth:</strong> Bandwidth refers to the maximum theoretical amount of data that can be transferred across a communication channel per second from a source to a destination. It represents the potential data-carrying capacity of the network and is measured in bits per second (bps, Mbps, Gbps).</p>
                <p style="margin-top: 0.6rem;"><strong>&bull; Throughput:</strong> Network throughput (actual data transfer rate) refers to the actual volume of data that successfully transfers from a source to a destination in a given period of time. It measures the practical real-time performance of the network.</p>
              </td>
            </tr>

            <tr>
              <td class="col-step" style="text-align: center;"><span class="table-step-badge">b</span></td>
              <td class="col-concept" style="font-weight: 700; color: var(--text); font-size: 1rem;">What is data packet? What is the measuring unit of bandwidth?</td>
              <td class="col-desc" style="font-size: 1rem; line-height: 1.75; color: var(--text);">
                <p><strong>&bull; Data Packet:</strong> A data packet is a small, standardized segment of data (typically 1,000 to 1,500 bytes) into which a larger message or file is broken down to be transmitted across a computer network or the Internet.</p>
                <p style="margin-top: 0.6rem;"><strong>&bull; Measuring Unit of Bandwidth:</strong> In digital computer networking, the measuring unit of bandwidth is <strong>bits per second (bps)</strong>, or higher units such as <strong>Kbps (Kilobits per second), Mbps (Megabits per second), and Gbps (Gigabits per second)</strong>. (In analog systems, bandwidth is measured in Hertz &mdash; Hz).</p>
              </td>
            </tr>

            <tr>
              <td class="col-step" style="text-align: center;"><span class="table-step-badge">c</span></td>
              <td class="col-concept" style="font-weight: 700; color: var(--text); font-size: 1rem;">List any two differences between bandwidth and throughput.</td>
              <td class="col-desc" style="font-size: 1rem; line-height: 1.75; color: var(--text);">
                <p style="font-weight: 700; margin-bottom: 0.4rem;">Two Key Differences:</p>
                <ul style="margin-left: 1.25rem; line-height: 1.8;">
                  <li><strong>1. Theoretical vs. Actual:</strong> <em>Bandwidth</em> denotes the maximum theoretical data-carrying capacity of a network channel, whereas <em>Network Throughput</em> denotes the actual volume of data successfully transferred across the network.</li>
                  <li><strong>2. Determinants:</strong> <em>Bandwidth</em> is fixed by cable hardware design and channel frequency, whereas <em>Throughput</em> fluctuates based on real-time network congestion, packet collisions, noise, and latency.</li>
                </ul>
              </td>
            </tr>

            <tr>
              <td class="col-step" style="text-align: center;"><span class="table-step-badge">d</span></td>
              <td class="col-concept" style="font-weight: 700; color: var(--text); font-size: 1rem;">What is guided communication channel? List any two guided communication channels.</td>
              <td class="col-desc" style="font-size: 1rem; line-height: 1.75; color: var(--text);">
                <p>A <strong>guided communication channel</strong> (also called bounded or wired transmission medium) is a physical communication pathway made of physical cables or wires that confine and direct electrical signals or light pulses along a predetermined physical path between sender and receiver.</p>
                <p style="margin-top: 0.5rem;"><strong>Two examples:</strong> (1) Twisted pair cable (UTP/STP), (2) Fiber optic cable (or Coaxial cable).</p>
              </td>
            </tr>

            <tr>
              <td class="col-step" style="text-align: center;"><span class="table-step-badge">e</span></td>
              <td class="col-concept" style="font-weight: 700; color: var(--text); font-size: 1rem;">What is unguided communication channel? List any two unguided communication channels.</td>
              <td class="col-desc" style="font-size: 1rem; line-height: 1.75; color: var(--text);">
                <p>An <strong>unguided communication channel</strong> (also called unbounded or wireless transmission medium) is a communication pathway that transmits electromagnetic waves (such as radio waves, microwaves, or infrared) freely through the air, water, or vacuum without using physical cables or wires.</p>
                <p style="margin-top: 0.5rem;"><strong>Two examples:</strong> (1) Radio waves (used in Wi-Fi and Bluetooth), (2) Microwaves (or Communication satellites / Infrared).</p>
              </td>
            </tr>

            <tr>
              <td class="col-step" style="text-align: center;"><span class="table-step-badge">f</span></td>
              <td class="col-concept" style="font-weight: 700; color: var(--text); font-size: 1rem;">List any four advantages of fiber optic cable.</td>
              <td class="col-desc" style="font-size: 1rem; line-height: 1.75; color: var(--text);">
                <ol style="margin-left: 1.25rem; line-height: 1.8;">
                  <li><strong>Massive Bandwidth:</strong> Transmits vastly higher volumes of data (multiple Gigabits and Terabits per second) compared to copper cables.</li>
                  <li><strong>Immunity to Electromagnetic Interference (EMI):</strong> Since it transmits pulses of light rather than electrical current, it is completely immune to electrical noise, power line interference, and lightning surges.</li>
                  <li><strong>Low Attenuation &amp; Long Reach:</strong> Experiences very low signal loss, allowing signals to travel over tens of kilometers without intermediate repeaters.</li>
                  <li><strong>High Speed &amp; Security:</strong> Data travels at the speed of light, and the cable is extremely difficult to tap or intercept without detection.</li>
                </ol>
              </td>
            </tr>

            <tr>
              <td class="col-step" style="text-align: center;"><span class="table-step-badge">g</span></td>
              <td class="col-concept" style="font-weight: 700; color: var(--text); font-size: 1rem;">What is Wi-Fi? List any two advantages of Wi-Fi.</td>
              <td class="col-desc" style="font-size: 1rem; line-height: 1.75; color: var(--text);">
                <p><strong>Wi-Fi (Wireless Fidelity)</strong> is a wireless networking technology that enables computing devices like smartphones, laptops, smart TVs, and printers to connect to a Local Area Network and access the Internet using radio waves (operating at 2.4 GHz and 5 GHz frequency bands) without physical cables.</p>
                <p style="margin-top: 0.5rem; font-weight: 700;">Two Key Advantages:</p>
                <ol style="margin-left: 1.25rem; line-height: 1.8;">
                  <li><strong>No Cables &amp; High Portability:</strong> Users can move freely and access network resources from anywhere within the radio coverage area.</li>
                  <li><strong>Multi-Device Support:</strong> A single Wi-Fi access point or router can connect dozens of diverse wireless devices simultaneously.</li>
                </ol>
              </td>
            </tr>

            <tr>
              <td class="col-step" style="text-align: center;"><span class="table-step-badge">h</span></td>
              <td class="col-concept" style="font-weight: 700; color: var(--text); font-size: 1rem;">List any two differences between Bluetooth and Wi-Fi.</td>
              <td class="col-desc" style="font-size: 1rem; line-height: 1.75; color: var(--text);">
                <p style="font-weight: 700; margin-bottom: 0.4rem;">Two Key Differences:</p>
                <ul style="margin-left: 1.25rem; line-height: 1.8;">
                  <li><strong>1. Coverage Range:</strong> <em>Bluetooth</em> is designed for short-range Personal Area Networks (PAN) typically within a 10-meter radius, whereas <em>Wi-Fi</em> is designed for Local Area Networks (LAN) covering a wide area of 50 to 100 meters or more.</li>
                  <li><strong>2. Speed &amp; Power Consumption:</strong> <em>Bluetooth</em> provides lower data transfer rates (up to 1&ndash;24 Mbps) and consumes very little battery power, whereas <em>Wi-Fi</em> provides high-speed data transfers (up to several Gbps) and consumes more electrical power.</li>
                </ul>
              </td>
            </tr>

            <tr>
              <td class="col-step" style="text-align: center;"><span class="table-step-badge">i</span></td>
              <td class="col-concept" style="font-weight: 700; color: var(--text); font-size: 1rem;">What is RFID? List any two advantages of RFID.</td>
              <td class="col-desc" style="font-size: 1rem; line-height: 1.75; color: var(--text);">
                <p><strong>RFID (Radio Frequency Identification)</strong> is a wireless communication technology that uses radio frequency signals to automatically identify, track, and exchange data with tagged objects, animals, or individuals from a distance without physical contact or line-of-sight optical scanning.</p>
                <p style="margin-top: 0.5rem; font-weight: 700;">Two Key Advantages:</p>
                <ol style="margin-left: 1.25rem; line-height: 1.8;">
                  <li><strong>No Line of Sight Required:</strong> Tags can be read through packaging, cardboard, glass, or plastic at high speed without manual barcode alignment.</li>
                  <li><strong>Automated &amp; Cashless Operations:</strong> Enables rapid automated processes like FASTag toll collection, warehouse inventory tracking, and electronic security door access.</li>
                </ol>
              </td>
            </tr>

            <tr>
              <td class="col-step" style="text-align: center;"><span class="table-step-badge">j</span></td>
              <td class="col-concept" style="font-weight: 700; color: var(--text); font-size: 1rem;">What is a media converter? List any two advantages of media converters.</td>
              <td class="col-desc" style="font-size: 1rem; line-height: 1.75; color: var(--text);">
                <p>A <strong>media converter</strong> is a networking hardware device that converts electrical signals (used in copper cables such as UTP with RJ-45) into light pulses (used in fiber optic cables), and vice versa, enabling seamless communication between disparate physical media.</p>
                <p style="margin-top: 0.5rem; font-weight: 700;">Two Key Advantages:</p>
                <ol style="margin-left: 1.25rem; line-height: 1.8;">
                  <li><strong>Extends Transmission Distance:</strong> Copper UTP cable has a segment limit of 100 meters; by converting to fiber optic signals, network reach can be extended over multiple kilometers.</li>
                  <li><strong>Cost-Effective Infrastructure Upgrades:</strong> Allows organizations to integrate high-speed fiber backbones into existing copper Ethernet networks without replacing all existing switches and cards.</li>
                </ol>
              </td>
            </tr>

            <tr>
              <td class="col-step" style="text-align: center;"><span class="table-step-badge">k</span></td>
              <td class="col-concept" style="font-weight: 700; color: var(--text); font-size: 1rem;">Write any two differences between hub and switch.</td>
              <td class="col-desc" style="font-size: 1rem; line-height: 1.75; color: var(--text);">
                <p style="font-weight: 700; margin-bottom: 0.4rem;">Two Key Differences:</p>
                <ul style="margin-left: 1.25rem; line-height: 1.8;">
                  <li><strong>1. Intelligence &amp; Traffic Transmission:</strong> A <em>Hub</em> is an unintelligent Layer 1 device that broadcasts incoming packets to all connected ports indiscriminately; a <em>Switch</em> is an intelligent Layer 2 device that inspects destination MAC addresses and forwards frames strictly to the recipient's port.</li>
                  <li><strong>2. Collision Domain:</strong> In a <em>Hub</em>, all ports share a single collision domain causing packet collisions; in a <em>Switch</em>, every port operates in its own dedicated collision domain, preventing collisions and optimizing network performance.</li>
                </ul>
              </td>
            </tr>

            <tr>
              <td class="col-step" style="text-align: center;"><span class="table-step-badge">l</span></td>
              <td class="col-concept" style="font-weight: 700; color: var(--text); font-size: 1rem;">What is network topology? List its types.</td>
              <td class="col-desc" style="font-size: 1rem; line-height: 1.75; color: var(--text);">
                <p><strong>Network Topology</strong> refers to the physical or logical arrangement, geometric layout, and cabling pattern of interconnected computers, cables, and networking devices on a computer network.</p>
                <p style="margin-top: 0.5rem; font-weight: 700;">Main Types of Network Topology:</p>
                <ol style="margin-left: 1.25rem; line-height: 1.8;">
                  <li>Bus Topology (Linear Topology)</li>
                  <li>Ring Topology (Circular Closed Loop)</li>
                  <li>Star Topology (Radial Hub/Switch Configuration)</li>
                  <li>Mesh Topology (Fully Redundant Point-to-Point)</li>
                  <li>Tree Topology (Hierarchical Combination)</li>
                  <li>Hybrid Topology (Integration of Multiple Topologies)</li>
                </ol>
              </td>
            </tr>

            <tr>
              <td class="col-step" style="text-align: center;"><span class="table-step-badge">m</span></td>
              <td class="col-concept" style="font-weight: 700; color: var(--text); font-size: 1rem;">What is bus topology? List any two disadvantages of it.</td>
              <td class="col-desc" style="font-size: 1rem; line-height: 1.75; color: var(--text);">
                <p><strong>Bus Topology</strong> is a network layout where all computer nodes and networking devices are connected in a linear sequence to a single continuous shared communication cable called the <em>backbone (or trunk)</em>, terminated at both ends.</p>
                <p style="margin-top: 0.5rem; font-weight: 700;">Two Key Disadvantages:</p>
                <ol style="margin-left: 1.25rem; line-height: 1.8;">
                  <li><strong>Single Point of Total Failure:</strong> If the central backbone cable breaks or a terminator fails, the entire network shuts down completely.</li>
                  <li><strong>Difficult Fault Troubleshooting:</strong> Pinpointing the exact location of a damaged segment or fault along the continuous bus cable is very challenging.</li>
                </ol>
              </td>
            </tr>

            <tr>
              <td class="col-step" style="text-align: center;"><span class="table-step-badge">n</span></td>
              <td class="col-concept" style="font-weight: 700; color: var(--text); font-size: 1rem;">What is star topology? List any two advantages of it.</td>
              <td class="col-desc" style="font-size: 1rem; line-height: 1.75; color: var(--text);">
                <p><strong>Star Topology</strong> is a network layout where every computer node is connected through a dedicated individual cable directly to a central connecting device such as a network switch or hub.</p>
                <p style="margin-top: 0.5rem; font-weight: 700;">Two Key Advantages:</p>
                <ol style="margin-left: 1.25rem; line-height: 1.8;">
                  <li><strong>High Fault Tolerance:</strong> If a single cable or computer fails, only that device is disconnected; the remaining network continues running normally.</li>
                  <li><strong>Easy Troubleshooting and Expansion:</strong> Nodes can be added or removed effortlessly without disturbing other connected computers, and switch port LEDs make fault identification immediate.</li>
                </ol>
              </td>
            </tr>

            <tr>
              <td class="col-step" style="text-align: center;"><span class="table-step-badge">o</span></td>
              <td class="col-concept" style="font-weight: 700; color: var(--text); font-size: 1rem;">What is PAN? List any two advantages of it.</td>
              <td class="col-desc" style="font-size: 1rem; line-height: 1.75; color: var(--text);">
                <p><strong>PAN (Personal Area Network)</strong> is a small computer network configured around an individual person within an immediate workspace spanning approximately 10 meters (33 feet) to connect personal electronic devices.</p>
                <p style="margin-top: 0.5rem; font-weight: 700;">Two Key Advantages:</p>
                <ol style="margin-left: 1.25rem; line-height: 1.8;">
                  <li><strong>Cost-Effective &amp; Simple:</strong> Requires no expensive cabling, switches, or routers; easily established using Bluetooth or USB.</li>
                  <li><strong>Portable &amp; Convenient:</strong> Highly portable and facilitates seamless synchronization between personal smartphones, smartwatches, earbuds, and laptops.</li>
                </ol>
              </td>
            </tr>

            <tr>
              <td class="col-step" style="text-align: center;"><span class="table-step-badge">p</span></td>
              <td class="col-concept" style="font-weight: 700; color: var(--text); font-size: 1rem;">List any two differences between PAN and LAN.</td>
              <td class="col-desc" style="font-size: 1rem; line-height: 1.75; color: var(--text);">
                <p style="font-weight: 700; margin-bottom: 0.4rem;">Two Key Differences:</p>
                <ul style="margin-left: 1.25rem; line-height: 1.8;">
                  <li><strong>1. Geographical Coverage:</strong> <em>PAN</em> covers an individual's immediate personal area within 10 meters (33 feet), whereas <em>LAN</em> spans an entire room, office, laboratory, building, or school campus (up to 1&ndash;2 km).</li>
                  <li><strong>2. Purpose &amp; Devices:</strong> <em>PAN</em> connects personal handheld gadgets (smartphones, headphones, mouse) for personal use, whereas <em>LAN</em> connects multiple workstations, servers, network printers, and storage systems to share resources across an organization.</li>
                </ul>
              </td>
            </tr>

            <tr>
              <td class="col-step" style="text-align: center;"><span class="table-step-badge">q</span></td>
              <td class="col-concept" style="font-weight: 700; color: var(--text); font-size: 1rem;">List any two differences between client-server and peer-to-peer network models.</td>
              <td class="col-desc" style="font-size: 1rem; line-height: 1.75; color: var(--text);">
                <p style="font-weight: 700; margin-bottom: 0.4rem;">Two Key Differences:</p>
                <ul style="margin-left: 1.25rem; line-height: 1.8;">
                  <li><strong>1. Central Control &amp; Roles:</strong> In a <em>Client-Server Network</em>, a dedicated server computer controls access, authentication, and resources, with clients requesting services; in a <em>Peer-to-Peer Network</em>, every computer has equal rights and can act as both client and server simultaneously without a central controller.</li>
                  <li><strong>2. Scalability &amp; Cost:</strong> <em>Client-Server Networks</em> are highly scalable to thousands of nodes but have high server and license costs; <em>Peer-to-Peer Networks</em> are inexpensive to set up but suitable only for small workgroups (&lt;10&ndash;15 PCs).</li>
                </ul>
              </td>
            </tr>

            <tr>
              <td class="col-step" style="text-align: center;"><span class="table-step-badge">r</span></td>
              <td class="col-concept" style="font-weight: 700; color: var(--text); font-size: 1rem;">What is an IP address? Write a difference between static IP address and dynamic IP address.</td>
              <td class="col-desc" style="font-size: 1rem; line-height: 1.75; color: var(--text);">
                <p><strong>IP Address:</strong> An IP (Internet Protocol) address is a unique numerical logical identifier assigned to every device connected to a computer network or the Internet using TCP/IP protocol.</p>
                <p style="margin-top: 0.5rem; font-weight: 700;">Static vs. Dynamic IP Address Difference:</p>
                <ul style="margin-left: 1.25rem; line-height: 1.8;">
                  <li><strong>Static IP Address:</strong> Manually configured and permanently fixed to a device (used for web servers, file servers, network printers, and security cameras).</li>
                  <li><strong>Dynamic IP Address:</strong> Temporarily leased to a device by a DHCP server and changes automatically each time the device joins or reconnects to the network.</li>
                </ul>
              </td>
            </tr>

            <tr>
              <td class="col-step" style="text-align: center;"><span class="table-step-badge">s</span></td>
              <td class="col-concept" style="font-weight: 700; color: var(--text); font-size: 1rem;">Define Internet and Intranet.</td>
              <td class="col-desc" style="font-size: 1rem; line-height: 1.75; color: var(--text);">
                <p><strong>&bull; Internet:</strong> The Internet is the world&rsquo;s largest, publicly accessible global computer network connecting millions of private, public, academic, corporate, and government networks using TCP/IP protocol.</p>
                <p style="margin-top: 0.6rem;"><strong>&bull; Intranet:</strong> An Intranet is a private, restricted computer network operating within a specific organization (such as a bank, university, or company) accessible exclusively to authorized internal staff behind protective enterprise firewalls.</p>
              </td>
            </tr>

          </tbody>
        </table>
      </div>

      <!-- 4. WRITE LONG ANSWER (FULL-WIDTH QA CARDS) -->
      <h3>4. Write Long Answer to the Following Questions:</h3>

      <div class="qa-card">
        <div class="qa-card-q">a. Explain bandwidth, broadband, and network throughput with examples.</div>
        <div class="qa-card-a">
          <p><strong>1. Bandwidth:</strong></p>
          <p>Bandwidth represents the theoretical maximum data-carrying capacity of a communication channel per second across a network from source to destination. In digital networks, it is quantified in bits per second (bps, Kbps, Mbps, Gbps). For instance, an Internet connection with a bandwidth of 250 Mbps indicates that up to 250 million bits of data can theoretically be transferred per second.</p>
          <br>
          <p><strong>2. Broadband:</strong></p>
          <p>Broadband refers to a high-capacity, high-speed transmission channel capable of transmitting data, voice, and high-definition video simultaneously over long distances using wide frequency bands. Unlike legacy narrowband dial-up lines, broadband provides fast, always-on connectivity. Common broadband types include:</p>
          <ul style="margin-left: 1.25rem; margin-top: 0.35rem; line-height: 1.8;">
            <li><em>Fiber-Optic Broadband (FTTH):</em> Transmits light pulses via glass fibers (e.g., 100 Mbps to 1 Gbps internet plans from WorldLink or Nepal Telecom).</li>
            <li><em>Wireless Broadband:</em> Utilizes 4G LTE or 5G cellular networks and high-speed Wi-Fi.</li>
            <li><em>DSL (Digital Subscriber Line) &amp; Cable Broadband:</em> Transmits high-speed data over existing copper telephone or television cable lines.</li>
          </ul>
          <br>
          <p><strong>3. Network Throughput:</strong></p>
          <p>Network throughput (also known as the actual data transfer rate) is the actual amount of data successfully transferred from source to destination in a given period of time. While bandwidth denotes maximum potential capacity, throughput measures real-world delivery rate (measured in bps or packets per second &mdash; pps).</p>
          <br>
          <p><strong>Tunnel Analogy:</strong></p>
          <p>Consider water flowing through a tunnel: <em>Bandwidth</em> is like the total physical width/diameter of the tunnel (how much water it could possibly handle), while <em>Network Throughput</em> is the actual volume of water flowing through per second, which may be reduced by blockages or friction (network congestion, interference, packet drops).</p>
        </div>
      </div>

      <div class="qa-card">
        <div class="qa-card-q">b. Compare 3G, 4G, and 5G mobile technologies.</div>
        <div class="qa-card-a">
          <p>Mobile telecommunication has evolved across multiple generations to meet escalating demands for higher speeds, lower latency, and massive device connectivity:</p>
          <ul style="margin-left: 1.25rem; margin-top: 0.35rem; line-height: 1.8;">
            <li><strong>Third Generation (3G):</strong> Introduced in the early 2000s AD based on UMTS and WCDMA technologies (operating at 850 MHz &ndash; 2100 MHz). It delivered speeds from 384 Kbps up to 42 Mbps, enabling mobile internet browsing, email, and basic video streaming on early smartphones.</li>
            <li><strong>Fourth Generation (4G):</strong> Commercially launched around 2009 AD based on LTE (Long-Term Evolution), WiMAX, and MIMO/OFDM technologies (600 MHz &ndash; 2.5 GHz). It provides data speeds up to 1 Gbps with latency around 20&ndash;30 ms, powering HD video streaming, VoIP calls, online gaming, and modern mobile apps.</li>
            <li><strong>Fifth Generation (5G):</strong> Launched in 2019 AD using advanced OFDM and Millimeter Wave (mmWave) radio frequencies (ranging from sub-1 GHz up to 100 GHz). It delivers peak speeds up to 20 Gbps with near-instantaneous latency (1&ndash;4 ms), designed to power the Internet of Things (IoT), autonomous vehicles, remote surgery, and augmented reality.</li>
          </ul>
          <div class="table-responsive educational-table-wrapper" style="margin-top: 1rem;">
            <table class="notes-table educational-structured-table">
              <thead>
                <tr>
                  <th>Feature</th>
                  <th>3G</th>
                  <th>4G</th>
                  <th>5G</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Introduced Year</strong></td>
                  <td>2001 AD</td>
                  <td>2009 AD</td>
                  <td>2019 AD</td>
                </tr>
                <tr>
                  <td><strong>Core Technology</strong></td>
                  <td>WCDMA / UMTS</td>
                  <td>LTE, WiMAX, MIMO</td>
                  <td>OFDM, mmWaves</td>
                </tr>
                <tr>
                  <td><strong>Peak Data Rate</strong></td>
                  <td>Up to 42 Mbps</td>
                  <td>Up to 1 Gbps</td>
                  <td>Up to 20 Gbps</td>
                </tr>
                <tr>
                  <td><strong>Latency</strong></td>
                  <td>100 &ndash; 500 ms</td>
                  <td>20 &ndash; 30 ms</td>
                  <td>1 &ndash; 4 ms (Ultra-low)</td>
                </tr>
                <tr>
                  <td><strong>Frequency Bands</strong></td>
                  <td>850 MHz &ndash; 2.1 GHz</td>
                  <td>600 MHz &ndash; 2.5 GHz</td>
                  <td>600 MHz &ndash; 100 GHz</td>
                </tr>
                <tr>
                  <td><strong>Typical Speeds</strong></td>
                  <td>3&ndash;7 Mbps download</td>
                  <td>10&ndash;50 Mbps download</td>
                  <td>100 Mbps &ndash; 10 Gbps download</td>
                </tr>
                <tr>
                  <td><strong>Key Applications</strong></td>
                  <td>Video calls, SMS, MMS, basic web</td>
                  <td>HD video, VoIP, web, mobile apps</td>
                  <td>IoT, VR/AR, Smart Cities, Autonomous Vehicles</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div class="qa-card">
        <div class="qa-card-q">c. Describe data packets and explain their components.</div>
        <div class="qa-card-a">
          <p><strong>Description of Data Packets:</strong></p>
          <p>When data or files (such as web pages, emails, photos, or videos) are transmitted over a computer network or the Internet, they are not transferred in one continuous piece. Instead, the TCP/IP protocol breaks the file into smaller chunks called <strong>datagrams or data packets</strong> (typically 1,000 to 1,500 bytes each). Breaking data into packets ensures efficient network traffic management, prevents large files from monopolizing the channel, allows multiple users to share bandwidth simultaneously, and permits corrupted packets to be resent individually without retransmitting the entire file.</p>
          <br>
          <p><strong>Three Primary Components of a Data Packet:</strong></p>
          <ol style="margin-left: 1.25rem; line-height: 1.8;">
            <li><strong>Header:</strong> Located at the front of each packet, the header contains vital routing and control metadata:
              <ul>
                <li><strong>Source IP Address:</strong> Identifies the sender computer.</li>
                <li><strong>Destination IP Address:</strong> Specifies the recipient computer.</li>
                <li><strong>Packet Sequence Number:</strong> Tracks packet ordering so the destination can reassemble packets in correct sequence.</li>
                <li><strong>Checksum:</strong> A mathematical value calculated over packet bytes to detect transmission errors.</li>
              </ul>
            </li>
            <li><strong>Payload (Data):</strong> The actual substantive data or segment of the user message being transported (e.g., text slice, image fragment, audio clip).</li>
            <li><strong>Trailer:</strong> Positioned at the end of the packet, it marks the end of the data packet and contains additional error-checking codes &mdash; most commonly <strong>Cyclic Redundancy Check (CRC)</strong> &mdash; allowing the receiving device to confirm that no bits were flipped during transit.</li>
          </ol>
          <p style="margin-top: 0.6rem;"><em>Example:</em> Transmitting the message <em>&ldquo;Nepal is our country&rdquo;</em> over the Internet may split it into 3 packets: Packet 1 (Data: &ldquo;Nepal&rdquo;), Packet 2 (Data: &ldquo;is our&rdquo;), Packet 3 (Data: &ldquo;country&rdquo;), each carrying the source IP, destination IP, and sequence number.</p>
        </div>
      </div>

      <div class="qa-card">
        <div class="qa-card-q">d. Explain wired communication channels with types of cables.</div>
        <div class="qa-card-a">
          <p>Wired (guided or bounded) communication channels use physical cables or wires to guide and constrain electrical or optical signals along a narrow, dedicated physical path. The three commonly utilized network cable types are:</p>
          <br>
          <p><strong>1. Twisted Pair Cable:</strong></p>
          <p>Consists of color-coded copper wires insulated in plastic and twisted together in helical pairs. Twisting cancels out electromagnetic interference (EMI) and crosstalk from neighboring pairs. It is terminated with modular <strong>RJ-45 connectors</strong>.</p>
          <ul style="margin-left: 1.25rem; line-height: 1.8;">
            <li><em>Unshielded Twisted Pair (UTP):</em> Contains 4 twisted pairs in a flexible plastic casing without metallic shielding (e.g., Cat5e, Cat6). It supports speeds from 10 Mbps to 10 Gbps with a maximum segment distance of 100 meters. Highly cost-effective and universally used in office LANs.</li>
            <li><em>Shielded Twisted Pair (STP):</em> Features an additional metallic foil or braided wire sheath surrounding the pairs to block severe external electrical interference in industrial environments.</li>
          </ul>
          <br>
          <p><strong>2. Coaxial Cable:</strong></p>
          <p>Consists of a central solid copper conductor surrounded by a dielectric insulator, a woven metallic shield, and an outer PVC jacket. It offers higher bandwidth than twisted pair over moderate distances and is widely used for Cable Television (CATV) distribution and broadband connections.</p>
          <br>
          <p><strong>3. Optical Fiber Cable:</strong></p>
          <p>Transmits data as pulses of light (photons) through microscopic strands of ultra-pure silica glass or polymer threads based on the physical principle of <strong>Total Internal Reflection (TIR)</strong>. Its structure consists of a glass <em>Core</em>, reflective <em>Cladding</em>, protective <em>Buffer Coating</em>, and outer <em>Jacket</em>. It delivers gigabit-to-terabit speeds over multi-kilometer distances with zero electromagnetic interference. Terminated with connectors like ST, SC, and MT-RJ.</p>
        </div>
      </div>

      <div class="qa-card">
        <div class="qa-card-q">e. Explain about any three wireless communication media.</div>
        <div class="qa-card-a">
          <p>Wireless (unguided or unbounded) communication media transmit data through electromagnetic waves (radio waves, microwaves, or infrared) propagating freely through the air, vacuum, or space. Three widely used wireless media are:</p>
          <br>
          <p><strong>1. Wi-Fi (Wireless Fidelity):</strong></p>
          <p>Wi-Fi is a short-to-medium range wireless networking technology based on IEEE 802.11 standards. It operates primarily on the <strong>2.4 GHz</strong> (longer range, moderate speed) and <strong>5 GHz</strong> (shorter range, ultra-high speed) radio frequency bands. A Wi-Fi router broadcasts radio signals to devices equipped with wireless network adapters (smartphones, laptops, smart TVs). Wi-Fi eliminates cabling clutter, enables mobile connectivity, and is ubiquitous in homes, schools, airports, and offices.</p>
          <br>
          <p><strong>2. Bluetooth:</strong></p>
          <p>Bluetooth is a short-range wireless radio technology designed for ad-hoc Personal Area Networks (PAN / Piconet) within a radius of approximately <strong>10 meters (33 feet)</strong>. Operating on the 2.4 GHz frequency band using Frequency-Hopping Spread Spectrum (FHSS) to avoid interference, Bluetooth facilitates low-power, direct wireless pairing between mobile phones, laptops, wireless earbuds, smartwatches, keyboards, and printers.</p>
          <br>
          <p><strong>3. Communication Satellite:</strong></p>
          <p>A communication satellite is an artificial satellite stationed in geostationary orbit (approximately 36,000 km above the equator). It receives uplink radio frequency signals transmitted from an earth station, amplifies and frequency-shifts the signals via onboard transponders, and downlinks them back to receiving earth stations across vast continental areas. Satellites enable global television broadcasting, GPS navigation, maritime communication, and intercontinental Internet access. <em>(Notably, Nepal&rsquo;s first nano-satellite, &ldquo;NepaliSat-1&rdquo;, was launched in 2019 AD into low-earth orbit for geographical imaging).</em></p>
        </div>
      </div>

      <div class="qa-card">
        <div class="qa-card-q">f. Describe RFID technology with its applications.</div>
        <div class="qa-card-a">
          <p><strong>Description of RFID Technology:</strong></p>
          <p><strong>RFID (Radio Frequency Identification)</strong> is an automatic wireless data capture technology that uses radio frequency electromagnetic waves to identify, track, and exchange stored data with tagged objects, animals, or humans without requiring direct physical contact or line-of-sight optical scanning.</p>
          <br>
          <p><strong>Core Components of an RFID System:</strong></p>
          <ol style="margin-left: 1.25rem; line-height: 1.8;">
            <li><strong>RFID Tag (Transponder):</strong> Composed of a microchip that stores a unique serial number or data and an antenna. Tags are categorized into:
              <ul>
                <li><em>Active RFID Tags:</em> Have their own internal battery power source and broadcast strong signals over long distances (up to 100 meters).</li>
                <li><em>Passive RFID Tags:</em> Have no battery; they are energized and activated by the electromagnetic radio field emitted by the RFID reader (lower cost, shorter read range).</li>
              </ul>
            </li>
            <li><strong>RFID Reader (Interrogator):</strong> A device equipped with antennas that emits radio waves to activate tags, reads the transmitted tag data, and forwards it to a computer system for verification and database updating.</li>
          </ol>
          <br>
          <p><strong>Key Practical Applications:</strong></p>
          <ul style="margin-left: 1.25rem; line-height: 1.8;">
            <li><strong>Electronic Toll Collection (FASTag):</strong> Affixed to vehicle windshields, enabling instant cashless toll tax deduction as the vehicle drives through toll gates without stopping.</li>
            <li><strong>Supply Chain &amp; Warehouse Inventory:</strong> Real-time automated tracking of pallets, shipping crates, and retail store products.</li>
            <li><strong>Contactless Smart Payments:</strong> Tap-and-go credit/debit cards and transit fare cards.</li>
            <li><strong>Access Control &amp; Security:</strong> Electronic RFID keycards for entering office buildings, hotel rooms, and restricted research facilities.</li>
            <li><strong>E-Passports &amp; ID Cards:</strong> Embedded RFID microchips in passports containing biometric and personal identity data.</li>
            <li><strong>Livestock &amp; Pet Tracking:</strong> Subcutaneous glass-encapsulated RFID microchips to track livestock movement and locate lost pets.</li>
          </ul>
        </div>
      </div>

      <div class="qa-card">
        <div class="qa-card-q">g. There are 25 computers in a building and they should share a printer and data from a computer. Which network architecture and structure do you prefer to connect these computers? Explain clearly.</div>
        <div class="qa-card-a">
          <p>For a network consisting of 25 computers in a building sharing a printer and centralized data, the optimal network architecture and topology recommendations are:</p>
          <br>
          <p><strong>1. Preferred Network Architecture: Client-Server Architecture</strong></p>
          <ul style="margin-left: 1.25rem; line-height: 1.8;">
            <li><em>Reason for Preference:</em> Peer-to-Peer (P2P) networks perform reliably only for small setups (under 10&ndash;15 computers). With 25 computers, P2P would result in severe network collisions, decentralized security loopholes, and difficult backup procedures.</li>
            <li><em>Implementation:</em> One high-performance computer is configured as the <strong>Central Server</strong>, while the remaining 24 computers function as <strong>Client Workstations</strong>. The server centrally hosts shared files, manages user login credentials, provides automated daily data backups, and acts as a Print Server managing the shared laser printer.</li>
          </ul>
          <br>
          <p><strong>2. Preferred Network Structure (Topology): Star Topology</strong></p>
          <ul style="margin-left: 1.25rem; line-height: 1.8;">
            <li><em>Reason for Preference:</em> Star topology is the most robust, manageable, and widely adopted topology for building LANs.</li>
            <li><em>Implementation:</em> Each of the 25 workstations and the central server is connected via dedicated <strong>UTP Cat6 cables</strong> (terminated with <strong>RJ-45 connectors</strong>) directly to a central <strong>24-port or 48-port Gigabit Network Switch</strong>.</li>
          </ul>
          <br>
          <p><strong>Key Benefits of this Solution:</strong></p>
          <ul style="margin-left: 1.25rem; line-height: 1.8;">
            <li><em>High Reliability &amp; Fault Isolation:</em> If any individual cable or workstation fails, only that computer goes offline; the other 24 computers and server continue operating uninterrupted.</li>
            <li><em>Zero Packet Collisions:</em> The Gigabit Switch provides dedicated bandwidth to each port.</li>
            <li><em>Effortless Printer &amp; Data Sharing:</em> All 25 users can send print jobs to the shared printer and access shared server folders with designated read/write permissions.</li>
          </ul>
        </div>
      </div>

      <div class="qa-card">
        <div class="qa-card-q">h. Describe about network topology and its types.</div>
        <div class="qa-card-a">
          <p><strong>Network Topology</strong> describes the geometric pattern, physical cabling layout, or logical signal pathway used to interconnect computers and networking hardware in a Local Area Network.</p>
          <br>
          <p><strong>Primary Types of Network Topologies:</strong></p>
          <br>
          <p><strong>1. Bus Topology (Linear):</strong> All computing nodes connect in a linear chain to a single continuous shared backbone cable (trunk). <em>Terminators</em> at both cable ends absorb signals to prevent signal reflection. It is economical and uses minimal cabling, but a break anywhere in the backbone collapses the entire network.</p>
          <br>
          <p><strong>2. Star Topology:</strong> Every node connects through a dedicated individual point-to-point cable directly to a central multiport switch or hub. It offers outstanding fault tolerance (single node failure doesn't affect others) and easy troubleshooting, though it depends heavily on the central switch.</p>
          <br>
          <p><strong>3. Ring Topology:</strong> Nodes are connected in a continuous circular closed loop without endpoints. Data tokens circulate unidirectionally from node to node, each computer acting as a repeater. Performance is predictable under load, but a single break in the ring halts communication unless dual-rings are installed.</p>
          <br>
          <p><strong>4. Mesh Topology:</strong> Every computer has a dedicated direct physical point-to-point link to every other node in the network (requiring \(n(n-1)/2\) links). It provides unmatched fault tolerance and data privacy, but installation costs and cabling complexity are exceptionally high.</p>
          <br>
          <p><strong>5. Tree Topology (Hierarchical):</strong> Integrates multiple star network clusters along a central linear bus backbone cable, creating a tree-like hierarchy of parent and child devices. Widely used for multi-department organizations.</p>
          <br>
          <p><strong>6. Hybrid Topology:</strong> A combination of two or more fundamentally different topologies (e.g., Star-Bus or Star-Ring) engineered to leverage the strengths of each layout while mitigating their weaknesses, ideal for scalable enterprise networks.</p>
          <div class="table-responsive educational-table-wrapper" style="margin-top: 1rem;">
            <table class="notes-table educational-structured-table">
              <thead>
                <tr>
                  <th>Topology</th>
                  <th>Cabling Cost</th>
                  <th>Fault Isolation</th>
                  <th>Reliability</th>
                  <th>Best Used For</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Bus</strong></td>
                  <td>Very Low</td>
                  <td>Difficult</td>
                  <td>Low (backbone break disables all)</td>
                  <td>Small temporary LANs</td>
                </tr>
                <tr>
                  <td><strong>Star</strong></td>
                  <td>Moderate to High</td>
                  <td>Very Easy</td>
                  <td>High (single node fault isolated)</td>
                  <td>Modern offices, schools, labs</td>
                </tr>
                <tr>
                  <td><strong>Ring</strong></td>
                  <td>Moderate</td>
                  <td>Difficult</td>
                  <td>Moderate (token-dependent)</td>
                  <td>High-load predictable loops</td>
                </tr>
                <tr>
                  <td><strong>Mesh</strong></td>
                  <td>Extremely High</td>
                  <td>Easy</td>
                  <td>Highest (redundant paths)</td>
                  <td>Critical core backbones</td>
                </tr>
                <tr>
                  <td><strong>Hybrid</strong></td>
                  <td>High</td>
                  <td>Easy</td>
                  <td>Very High</td>
                  <td>Large enterprise networks</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

  `
};

// Assemble new topics array: topics 1 to 12 preserved + updated Topic 13
const updatedTopics = [
  ...preservedTopics,
  solvedExerciseTopic
];

// Update ONLY ch1 in memory
allNotes.class10.computerScience[0] = {
  ...ch1,
  topics: updatedTopics
};

// Check hashes of all protected data BEFORE writing to disk
const afterHashes = {
  class6: hashObj(allNotes.class6),
  class7: hashObj(allNotes.class7),
  class8: hashObj(allNotes.class8),
  class9: hashObj(allNotes.class9),
  ch2: hashObj(allNotes.class10.computerScience[1]),
  ch3: hashObj(allNotes.class10.computerScience[2]),
  ch4: hashObj(allNotes.class10.computerScience[3]),
  ch5: hashObj(allNotes.class10.computerScience[4]),
};

let allMatch = true;
Object.keys(beforeHashes).forEach(key => {
  if (beforeHashes[key] !== afterHashes[key]) {
    console.error(`MISMATCH on ${key}: Before=${beforeHashes[key]}, After=${afterHashes[key]}`);
    allMatch = false;
  } else {
    console.log(`MATCH OK on ${key}: ${beforeHashes[key]}`);
  }
});

if (!allMatch) {
  console.error('FATAL: Protected data was accidentally altered. Aborting without saving.');
  process.exit(1);
}

// Write the updated file
const outputCode = '// Computer Science Notes Data for Classes 6, 7, 8, 9, and 10\nconst notesData = ' + JSON.stringify(allNotes, null, 2) + ';\n';
fs.writeFileSync(notesDataPath, outputCode, 'utf8');
console.log('SUCCESS: studywithankit/js/notes-data.js updated with expansive table & QA cards!');

// Synchronize scratch backups
const buildDataPath = path.join(__dirname, 'build-data.js');
if (fs.existsSync(buildDataPath)) {
  fs.writeFileSync(buildDataPath, outputCode, 'utf8');
  console.log('Synchronized scratch/build-data.js');
}
const restoredPath = path.join(__dirname, 'restored-build-data.js');
if (fs.existsSync(restoredPath)) {
  fs.writeFileSync(restoredPath, outputCode, 'utf8');
  console.log('Synchronized scratch/restored-build-data.js');
}
