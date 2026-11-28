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

console.log('BEFORE HASHES CALCULATED');

const ch1 = allNotes.class10.computerScience[0];

// Keep topics 1 to 7 unchanged
const topic1_7 = ch1.topics.slice(0, 7);

// Topic 8: 1.8 Types of Computer Network
const topic8 = {
  title: "1.8 Types of Computer Network",
  content: `
      <p>Computer networks are categorized primarily according to their <strong>geographical size, physical span, data transfer rate, and administrative ownership</strong>. The four principal categories are:</p>

      <div class="step-card-grid">
        <div class="step-card">
          <span class="step-badge">PAN</span>
          <span><strong>PAN (Personal Area Network):</strong> Interconnects personal computing devices within an individual&rsquo;s immediate workspace (up to 10 meters).</span>
        </div>
        <div class="step-card">
          <span class="step-badge">LAN</span>
          <span><strong>LAN (Local Area Network):</strong> Spans a localized physical area like a room, office, laboratory, or school campus (up to 1 to 2 kilometers).</span>
        </div>
        <div class="step-card">
          <span class="step-badge">MAN</span>
          <span><strong>MAN (Metropolitan Area Network):</strong> Encompasses an entire city or metropolitan district (5 to 50 kilometers).</span>
        </div>
        <div class="step-card">
          <span class="step-badge">WAN</span>
          <span><strong>WAN (Wide Area Network):</strong> Spans across nations, continents, or the entire globe (e.g., the Internet).</span>
        </div>
      </div>

      <h3>1.8.1 Personal Area Network (PAN)</h3>
      <p>A <strong>Personal Area Network (PAN)</strong> is the smallest network configuration, designed around an individual person within a short radius of approximately <strong>10 meters (33 feet)</strong>. It interconnects personal electronic devices such as smartphones, laptops, desktop computers, tablets, wireless earbuds, smartwatches, keyboards, and printers.</p>

      <figure class="note-figure">
        <img src="assets/images/class 10 chapter 1/personalareanetwork.png" alt="Personal Area Network PAN Diagram showing interconnected personal devices" class="note-figure-img">
        <figcaption class="note-caption">
          Figure 1.23: Personal Area Network (PAN) &mdash; Short-Range Interconnection of Personal Computing Devices and Peripherals (Within 10m)
        </figcaption>
      </figure>

      <ul>
        <li><strong>Wired PAN:</strong> Established using physical cables like USB (Universal Serial Bus) or Firewire (e.g., connecting a mobile phone to a laptop via USB cable).</li>
        <li><strong>Wireless PAN (WPAN):</strong> Established using short-range wireless technologies such as Bluetooth, Wi-Fi Direct, and IrDA (Infrared Data Association) (e.g., pairing wireless headphones or transferring photos via Bluetooth).</li>
      </ul>

      <div class="step-card-grid">
        <div class="step-card">
          <span class="step-badge">✔️</span>
          <span><strong>Advantages of PAN:</strong> No expensive cabling or complex network hardware required; highly portable and convenient; low power consumption; easy setup and maintenance; relatively secure due to short physical reach.</span>
        </div>
        <div class="step-card">
          <span class="step-badge">❌</span>
          <span><strong>Disadvantages of PAN:</strong> Extremely limited physical range (confined within 10 meters); low data transmission rates compared to LAN; can support only a restricted number of simultaneously connected devices; wireless signals easily blocked by walls and obstacles.</span>
        </div>
      </div>

      <h3>1.8.2 Local Area Network (LAN)</h3>
      <p>A <strong>Local Area Network (LAN)</strong> is an interconnected group of computers, servers, and peripheral devices located within a geographically restricted area such as a single computer laboratory, office room, multistoried building, or school campus (typically extending up to 1 to 2 kilometers).</p>

      <figure class="note-figure">
        <img src="assets/images/class 10 chapter 1/LAN.png" alt="Local Area Network LAN in a Building" class="note-figure-img">
        <figcaption class="note-caption">
          Figure 1.24: Local Area Network (LAN) in a Building &mdash; Interconnected Workstations Sharing Centralized Servers, Network Switches, and Peripherals
        </figcaption>
      </figure>

      <ul>
        <li><strong>Cabled LAN:</strong> Uses physical transmission media such as Unshielded Twisted Pair (UTP Cat6 cables with RJ-45 connectors), Shielded Twisted Pair (STP), or optical fiber.</li>
        <li><strong>Wireless LAN (WLAN):</strong> Employs high-frequency radio waves (Wi-Fi) to connect devices without physical cables, ideal where physical cabling is impractical or difficult.</li>
        <li><strong>Ownership:</strong> Privately owned, installed, and controlled by a single school, university, hospital, bank, or commercial office.</li>
      </ul>

      <div class="step-card-grid">
        <div class="step-card">
          <span class="step-badge">✔️</span>
          <span><strong>Advantages of LAN:</strong> Resource sharing (printers, scanners, storage drives); centralized software and file storage; high data transfer rates (100 Mbps to 1000 Mbps / 10 Gbps); highly cost-effective; single internet connection can be shared across all workstations; unaffected by external environmental factors.</span>
        </div>
        <div class="step-card">
          <span class="step-badge">❌</span>
          <span><strong>Disadvantages of LAN:</strong> Limited to a localized geographic area; entire network fails if the central switch or primary server crashes; security risks if unauthorized access is gained internally.</span>
        </div>
      </div>

      <h3>Comparison Table: PAN vs. LAN</h3>
      <div class="table-responsive educational-table-wrapper">
        <table class="notes-table educational-structured-table">
          <thead>
            <tr>
              <th>Feature</th>
              <th>Personal Area Network (PAN)</th>
              <th>Local Area Network (LAN)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Geographical Coverage</strong></td>
              <td>Within an individual&rsquo;s immediate range (around 10 meters / 33 feet)</td>
              <td>Confined within a room, office, building, or campus (up to 1&ndash;2 km)</td>
            </tr>
            <tr>
              <td><strong>Connecting Devices</strong></td>
              <td>Personal gadgets (smartphones, tablets, laptops, wireless earbuds)</td>
              <td>Multiple workstations, servers, network printers, scanners, switches</td>
            </tr>
            <tr>
              <td><strong>Data Transfer Rate</strong></td>
              <td>Low to Moderate (up to 1&ndash;24 Mbps via Bluetooth)</td>
              <td>Very High (100 Mbps to 10 Gbps / 40 Gbps)</td>
            </tr>
            <tr>
              <td><strong>Primary Purpose</strong></td>
              <td>Personal device pairing and data synchronization</td>
              <td>Sharing computing resources, files, databases, and internet access</td>
            </tr>
            <tr>
              <td><strong>Installation Cost</strong></td>
              <td>Negligible / Very low</td>
              <td>Moderate (requires switches, cabling, network cards)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3>1.8.3 Metropolitan Area Network (MAN)</h3>
      <p>A <strong>Metropolitan Area Network (MAN)</strong> is a larger computer network spanning an entire town, municipality, or metropolitan city (spanning typically <strong>5 to 50 kilometers</strong>). It is formed by interconnecting multiple LANs located across different parts of the city using high-capacity optical fiber cables, coaxial distribution lines, or microwave links.</p>

      <figure class="note-figure">
        <img src="assets/images/class 10 chapter 1/MAN.png" alt="Metropolitan Area Network MAN of a Big Office" class="note-figure-img">
        <figcaption class="note-caption">
          Figure 1.25: Metropolitan Area Network (MAN) of a Big Office &mdash; Interconnecting Head Office and Branch LANs across a City
        </figcaption>
      </figure>

      <ul>
        <li><strong>Real-World Examples:</strong> Interconnected branches of a commercial bank across Kathmandu, Lalitpur, and Bhaktapur; municipal government administration networks; Cable Television (CATV) distribution systems across a city.</li>
      </ul>

      <div class="step-card-grid">
        <div class="step-card">
          <span class="step-badge">✔️</span>
          <span><strong>Advantages of MAN:</strong> Facilitates high-speed communication between branch offices in a city; central administrative control and data consolidation; larger coverage than LAN; higher bandwidth than typical WAN.</span>
        </div>
        <div class="step-card">
          <span class="step-badge">❌</span>
          <span><strong>Disadvantages of MAN:</strong> More costly and complex to install and maintain than LAN; requires fiber optic cabling or services leased from telecom ISPs; security management is more challenging over city-wide links.</span>
        </div>
      </div>

      <h3>1.8.4 Wide Area Network (WAN)</h3>
      <p>A <strong>Wide Area Network (WAN)</strong> is a colossal telecommunication network that spans expansive geographical regions &mdash; across districts, entire countries, continents, or the entire globe. A WAN is created by interconnecting diverse LANs and MANs using high-end routers, leased telecom telephone lines, microwave transmission towers, undersea fiber-optic submarine cables, and communication satellites.</p>

      <figure class="note-figure">
        <img src="assets/images/class 10 chapter 1/wan.png" alt="Wide Area Network WAN Global Connections" class="note-figure-img">
        <figcaption class="note-caption">
          Figure 1.26: Wide Area Network (WAN) &mdash; Global Telecommunication Network Spanning Countries and Continents
        </figcaption>
      </figure>

      <ul>
        <li><strong>Real-World Examples:</strong> The global <strong>Internet</strong> (the world&rsquo;s largest public WAN); multinational corporate networks; worldwide bank ATM networks; airline flight reservation systems.</li>
      </ul>

      <div class="step-card-grid">
        <div class="step-card">
          <span class="step-badge">✔️</span>
          <span><strong>Advantages of WAN:</strong> Encompasses the largest geographical expanse; enables instantaneous global communication (email, video conferences, e-commerce); permits remote data exchange across continents.</span>
        </div>
        <div class="step-card">
          <span class="step-badge">❌</span>
          <span><strong>Disadvantages of WAN:</strong> High setup and recurring maintenance expenses paid to telecom carriers; vulnerable to global security threats, viruses, worms, and hackers; bandwidth is variable and propagation latency is higher than LAN; susceptible to weather and environmental disruptions (for satellite links).</span>
        </div>
      </div>

      <h3>Comprehensive Comparison: PAN vs. LAN vs. MAN vs. WAN</h3>
      <div class="table-responsive educational-table-wrapper">
        <table class="notes-table educational-structured-table">
          <thead>
            <tr>
              <th>Parameter</th>
              <th>PAN</th>
              <th>LAN</th>
              <th>MAN</th>
              <th>WAN</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Geographical Span</strong></td>
              <td>Within 10 meters (33 ft)</td>
              <td>Single room/building (up to 1&ndash;2 km)</td>
              <td>City or town (5&ndash;50 km)</td>
              <td>Country, continent, global</td>
            </tr>
            <tr>
              <td><strong>Data Transfer Speed</strong></td>
              <td>Moderate (1&ndash;24 Mbps)</td>
              <td>Ultra-High (100 Mbps&ndash;10 Gbps)</td>
              <td>High (Up to 1 Gbps)</td>
              <td>Moderate to High (variable)</td>
            </tr>
            <tr>
              <td><strong>Propagation Delay</strong></td>
              <td>Negligible</td>
              <td>Very Low</td>
              <td>Moderate</td>
              <td>High</td>
            </tr>
            <tr>
              <td><strong>Error Rate</strong></td>
              <td>Low</td>
              <td>Lowest</td>
              <td>Moderate</td>
              <td>Highest</td>
            </tr>
            <tr>
              <td><strong>Ownership / Control</strong></td>
              <td>Individual person</td>
              <td>Private organization / school</td>
              <td>Single or multiple consortiums / ISPs</td>
              <td>Distributed across telecom carriers</td>
            </tr>
            <tr>
              <td><strong>Transmission Media</strong></td>
              <td>Bluetooth, USB, IrDA, NFC</td>
              <td>UTP/STP cable, Wi-Fi</td>
              <td>Optical fiber, coaxial, microwave</td>
              <td>Submarine cables, satellites, microwave</td>
            </tr>
          </tbody>
        </table>
      </div>
  `
};

// Topic 9: 1.9 Networking Architecture
const topic9 = {
  title: "1.9 Networking Architecture",
  content: `
      <p><strong>Network Architecture</strong> specifies the overall structural framework, communication protocols, and division of computational roles and operational responsibilities among interconnected computers on a network. The two fundamental models are:</p>

      <div class="step-card-grid">
        <div class="step-card">
          <span class="step-badge">1</span>
          <span><strong>Client-Server Architecture:</strong> Centralized model where dedicated, powerful server computers manage network resources and satisfy requests initiated by client workstations.</span>
        </div>
        <div class="step-card">
          <span class="step-badge">2</span>
          <span><strong>Peer-to-Peer Architecture:</strong> Decentralized model where all connected computers share equal status, rights, and capabilities without a central governing server.</span>
        </div>
      </div>

      <h3>1.9.1 Client-Server Networking Architecture (Domain Model)</h3>
      <p>In a <strong>Client-Server Network</strong>, computing roles are distinct and hierarchically structured:</p>
      <ul>
        <li><strong>Server:</strong> A high-performance central computer equipped with robust processors, large RAM, and high-capacity storage drives. It controls network operations, authenticates users, enforces security rights, and provides shared services (such as file hosting, database access, print management, web serving, and email hosting).</li>
        <li><strong>Client (Workstation):</strong> A standard desktop PC, laptop, or mobile device used by end users to send service requests across the network to the server and process the returned data.</li>
      </ul>

      <figure class="note-figure">
        <img src="assets/images/class 10 chapter 1/client server architecture.png" alt="Client-Server Networking Architecture Diagram" class="note-figure-img">
        <figcaption class="note-caption">
          Figure 1.27: Client-Server Architecture &mdash; Centralized Server Managing Resources for Interconnected Client Workstations
        </figcaption>
      </figure>

      <div class="step-card-grid">
        <div class="step-card">
          <span class="step-badge">✔️</span>
          <span><strong>Advantages of Client-Server Architecture:</strong>
            <ul>
              <li><strong>Centralized Control:</strong> Files, databases, and user credentials are administered centrally from the server.</li>
              <li><strong>Enhanced Security:</strong> Unauthorized individuals cannot access resources; robust permissions and firewall policies protect data.</li>
              <li><strong>Automated Central Backup:</strong> Data can be routinely backed up on the central server without disrupting individual client machines.</li>
              <li><strong>High Scalability:</strong> Can easily expand to accommodate hundreds or thousands of client workstations without performance degradation.</li>
            </ul>
          </span>
        </div>
        <div class="step-card">
          <span class="step-badge">❌</span>
          <span><strong>Disadvantages of Client-Server Architecture:</strong>
            <ul>
              <li><strong>Single Point of Failure:</strong> Workstations depend entirely on the server; if the central server fails, the whole network becomes inaccessible.</li>
              <li><strong>High Cost:</strong> Dedicated server hardware, high-end operating system licenses, and network infrastructure are expensive.</li>
              <li><strong>Requires Administration:</strong> Demands a trained, professional network administrator to manage and maintain the server system.</li>
            </ul>
          </span>
        </div>
      </div>

      <h3>1.9.2 Peer-to-Peer Networking Architecture (Workgroup Model)</h3>
      <p>In a <strong>Peer-to-Peer (P2P) Network</strong>, there is no centralized dedicated server. Instead, two or more client computers are linked together, with each workstation possessing <strong>equal rights, permissions, and responsibilities</strong>. Each node functions simultaneously as both a <strong>client</strong> (requesting resources from peers) and a <strong>server</strong> (supplying stored files, applications, or printer access to other peers).</p>

      <figure class="note-figure">
        <img src="assets/images/class 10 chapter 1/peertopeer.png" alt="Peer-to-Peer P2P Network Architecture" class="note-figure-img">
        <figcaption class="note-caption">
          Figure 1.28: Peer-to-Peer (P2P) Architecture &mdash; Decentralized Workgroup with Direct Resource Sharing between Equal Nodes
        </figcaption>
      </figure>

      <div class="step-card-grid">
        <div class="step-card">
          <span class="step-badge">✔️</span>
          <span><strong>Advantages of Peer-to-Peer Architecture:</strong>
            <ul>
              <li><strong>Cost-Effective:</strong> Does not require expensive dedicated server hardware or specialized server operating systems.</li>
              <li><strong>Simple Setup &amp; Configuration:</strong> Very easy to set up using standard operating systems (like Windows or Linux).</li>
              <li><strong>No Single Point of Failure:</strong> If one workstation breaks down, the other computers on the network continue operating unaffected.</li>
            </ul>
          </span>
        </div>
        <div class="step-card">
          <span class="step-badge">❌</span>
          <span><strong>Disadvantages of Peer-to-Peer Architecture:</strong>
            <ul>
              <li><strong>Lower Security:</strong> Lacks central security enforcement; each user must manage permissions on their own local machine.</li>
              <li><strong>Decentralized Backup:</strong> Files are scattered across various computers, making unified data backup difficult.</li>
              <li><strong>Limited Scalability:</strong> Network performance drops significantly when the number of computers exceeds 10 to 15 nodes.</li>
            </ul>
          </span>
        </div>
      </div>

      <h3>Comparison: Client-Server Architecture vs. Peer-to-Peer Architecture</h3>
      <div class="table-responsive educational-table-wrapper">
        <table class="notes-table educational-structured-table">
          <thead>
            <tr>
              <th>Feature</th>
              <th>Client-Server Architecture</th>
              <th>Peer-to-Peer (P2P) Architecture</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Central Controller</strong></td>
              <td>Dedicated server controls and manages all network resources.</td>
              <td>No central server; all interconnected computers have equal status.</td>
            </tr>
            <tr>
              <td><strong>Role of Computers</strong></td>
              <td>Roles are fixed: Server provides services, Clients request services.</td>
              <td>Each computer acts as both a client and a server simultaneously.</td>
            </tr>
            <tr>
              <td><strong>Security Level</strong></td>
              <td>High security managed centrally by network administrator.</td>
              <td>Low security; managed individually at each workstation.</td>
            </tr>
            <tr>
              <td><strong>Data Backup</strong></td>
              <td>Centralized and scheduled automatically on the server.</td>
              <td>Decentralized; each user must back up their own files locally.</td>
            </tr>
            <tr>
              <td><strong>Setup &amp; Running Cost</strong></td>
              <td>High (demands specialized server hardware and licenses).</td>
              <td>Low and economical (uses standard desktop PCs and OS).</td>
            </tr>
            <tr>
              <td><strong>Network Size / Scalability</strong></td>
              <td>Highly scalable (suitable for large networks with 1000s of nodes).</td>
              <td>Best suited for small networks (typically under 10 to 15 PCs).</td>
            </tr>
          </tbody>
        </table>
      </div>
  `
};

// Topic 10: 1.10 IP ADDRESSING
const topic10 = {
  title: "1.10 IP ADDRESSING",
  content: `
      <div class="callout callout-remember">
        <div class="callout-title">📌 DEFINITION OF IP ADDRESS</div>
        <p>An <strong>IP Address (Internet Protocol Address)</strong> is a unique numerical logical identifier assigned to every computer and communicating device connected to a computer network or the Internet using TCP/IP protocol.</p>
        <p>Just as a postal parcel requires a destination street address to be delivered correctly, data packets traveling across the Internet require an IP address to find and reach the exact target destination.</p>
      </div>

      <h3>Two Fundamental Functions of an IP Address:</h3>
      <div class="step-card-grid">
        <div class="step-card">
          <span class="step-badge">1</span>
          <span><strong>Host or Network Interface Identification:</strong> Distinguishes a specific device uniquely among all devices connected to the network.</span>
        </div>
        <div class="step-card">
          <span class="step-badge">2</span>
          <span><strong>Location Addressing:</strong> Provides the logical path and routing location so routers can forward data across interconnected subnets to the host.</span>
        </div>
      </div>

      <h3>Physical Address (MAC) vs. Logical Address (IP):</h3>
      <div class="table-responsive educational-table-wrapper">
        <table class="notes-table educational-structured-table">
          <thead>
            <tr>
              <th>Feature</th>
              <th>MAC Address (Media Access Control)</th>
              <th>IP Address (Internet Protocol)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Type of Address</strong></td>
              <td>Physical (Hardware) Address</td>
              <td>Logical (Software) Address</td>
            </tr>
            <tr>
              <td><strong>OSI Layer</strong></td>
              <td>Data Link Layer (Layer 2)</td>
              <td>Network Layer (Layer 3)</td>
            </tr>
            <tr>
              <td><strong>Bit Size</strong></td>
              <td>48 bits (6 bytes), represented in hexadecimal (e.g., <code>00:1A:2B:3C:4D:5E</code>)</td>
              <td>32 bits for IPv4; 128 bits for IPv6</td>
            </tr>
            <tr>
              <td><strong>Permanence</strong></td>
              <td>Permanently hardcoded into NIC by manufacturer</td>
              <td>Assigned dynamically (via DHCP) or statically configured via software</td>
            </tr>
            <tr>
              <td><strong>Routability</strong></td>
              <td>Non-routable across different logical networks</td>
              <td>Universally routable across the global Internet</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3>1. IPv4 (Internet Protocol Version 4)</h3>
      <p><strong>IPv4</strong> is the most widely adopted version of IP addressing. It is a <strong>32-bit</strong> binary address format, offering a theoretical total of \( 2^{32} \approx 4.29 \text{ billion} \) unique addresses.</p>
      <ul>
        <li><strong>Dotted Decimal Notation:</strong> The 32 bits are divided into <strong>4 octets (bytes)</strong> of 8 bits each, separated by periods (dots). Each octet has a decimal value between 0 and 255 (e.g., <code>192.168.10.1</code>).</li>
        <li><strong>Address Structure:</strong> An IPv4 address is split into two components:
          <ul>
            <li><strong>Network ID (NetID):</strong> Identifies the specific physical or logical network to which the device is connected.</li>
            <li><strong>Host ID (HostID):</strong> Identifies the specific individual workstation or device on that network.</li>
          </ul>
        </li>
      </ul>

      <figure class="note-figure">
        <img src="assets/images/class 10 chapter 1/IPV4.png" alt="IPv4 Addressing Structure and Node Configuration" class="note-figure-img">
        <figcaption class="note-caption">
          Figure 1.29: IPv4 Addressing &amp; Structure &mdash; 32-Bit Dotted Decimal Address Scheme and Network Node Assignment
        </figcaption>
      </figure>

      <h4>Classes of IPv4 Addresses:</h4>
      <div class="table-responsive educational-table-wrapper">
        <table class="notes-table educational-structured-table">
          <thead>
            <tr>
              <th>Class</th>
              <th>Address Range (First Octet)</th>
              <th>Address Structure</th>
              <th>Number of Networks</th>
              <th>Number of Hosts per Network</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Class A</strong></td>
              <td><code>1.0.0.0</code> &ndash; <code>126.255.255.255</code></td>
              <td>NetID . HostID . HostID . HostID</td>
              <td>126 (\(2^7 - 2\))</td>
              <td>16,777,214 hosts</td>
            </tr>
            <tr>
              <td><strong>Class B</strong></td>
              <td><code>128.0.0.0</code> &ndash; <code>191.255.255.255</code></td>
              <td>NetID . NetID . HostID . HostID</td>
              <td>16,384 (\(2^{14}\))</td>
              <td>65,534 hosts</td>
            </tr>
            <tr>
              <td><strong>Class C</strong></td>
              <td><code>192.0.0.0</code> &ndash; <code>223.255.255.255</code></td>
              <td>NetID . NetID . NetID . HostID</td>
              <td>2,097,150 (\(2^{21}\))</td>
              <td>254 hosts</td>
            </tr>
            <tr>
              <td><strong>Class D</strong></td>
              <td><code>224.0.0.0</code> &ndash; <code>239.255.255.255</code></td>
              <td>Reserved for Multicast Groups</td>
              <td>N/A</td>
              <td>N/A</td>
            </tr>
            <tr>
              <td><strong>Class E</strong></td>
              <td><code>240.0.0.0</code> &ndash; <code>255.255.255.254</code></td>
              <td>Reserved for Future Research &amp; Experimental Purposes</td>
              <td>N/A</td>
              <td>N/A</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="callout callout-doyouknow">
        <div class="callout-title">💡 LOOPBACK ADDRESS (127.0.0.1)</div>
        <p>The IP address block <code>127.0.0.0</code> to <code>127.255.255.255</code> is strictly reserved for the <strong>Loopback (localhost)</strong> function. It is used in diagnostic tests (e.g., executing <code>ping 127.0.0.1</code> in Command Prompt) to verify whether a computer&rsquo;s Network Interface Card (NIC) and TCP/IP protocol stack are operating properly without transmitting packets onto an external physical network.</p>
      </div>

      <h3>2. IPv6 (Internet Protocol Version 6)</h3>
      <p>Because the worldwide population of internet-connected computers, smartphones, tablets, IoT smart devices, and vehicles grew exponentially, the 4.3 billion address pool of IPv4 has run out. To solve this shortage permanently, <strong>IPv6</strong> was developed.</p>
      <ul>
        <li>Uses a <strong>128-bit</strong> binary address format, generating approximately \( 2^{128} \approx 3.4 \times 10^{38} \) unique addresses (virtually inexhaustible).</li>
        <li>Represented in <strong>Hexadecimal Colon Notation</strong>: 8 blocks of 4 hexadecimal digits separated by colons (e.g., <code>2001:0db8:85a3:0000:0000:8a2e:0370:7334</code>).</li>
        <li>Features native IPSec encryption security, automated configuration (SLAAC) without needing DHCP, and streamlined headers for faster router processing.</li>
      </ul>

      <figure class="note-figure">
        <img src="assets/images/class 10 chapter 1/ipv6.png" alt="IPv6 128-bit Hexadecimal Address Format" class="note-figure-img">
        <figcaption class="note-caption">
          Figure 1.30: IPv6 Addressing &mdash; 128-Bit Hexadecimal Format Overcoming IPv4 Address Exhaustion
        </figcaption>
      </figure>

      <h3>Comparison: IPv4 vs. IPv6</h3>
      <div class="table-responsive educational-table-wrapper">
        <table class="notes-table educational-structured-table">
          <thead>
            <tr>
              <th>Feature</th>
              <th>IPv4</th>
              <th>IPv6</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Address Bit Length</strong></td>
              <td>32 bits (4 bytes)</td>
              <td>128 bits (16 bytes)</td>
            </tr>
            <tr>
              <td><strong>Total Address Space</strong></td>
              <td>\( 2^{32} \approx 4.29 \times 10^9 \) addresses</td>
              <td>\( 2^{128} \approx 3.4 \times 10^{38} \) addresses</td>
            </tr>
            <tr>
              <td><strong>Notation Format</strong></td>
              <td>Dotted decimal (e.g., <code>192.168.1.1</code>)</td>
              <td>Hexadecimal colon (e.g., <code>2001:db8::1</code>)</td>
            </tr>
            <tr>
              <td><strong>Number of Blocks</strong></td>
              <td>4 octets (8 bits each)</td>
              <td>8 groups of 4 hex digits (16 bits each)</td>
            </tr>
            <tr>
              <td><strong>Configuration</strong></td>
              <td>Manual or dynamic via DHCP</td>
              <td>Auto-configuration (SLAAC) or DHCPv6</td>
            </tr>
            <tr>
              <td><strong>Security (IPSec)</strong></td>
              <td>Optional add-on</td>
              <td>Mandatory and natively integrated</td>
            </tr>
          </tbody>
        </table>
      </div>
  `
};

// Topic 11: 1.11 Concept of Internet, Intranet and Extranet
const topic11 = {
  title: "1.11 Concept of Internet, Intranet and Extranet",
  content: `
      <p>Modern telecommunication networks operate across three distinct operational and security boundaries: the <strong>Internet</strong>, an <strong>Intranet</strong>, and an <strong>Extranet</strong>.</p>

      <h3>1.11.1 The Internet (Public Global Network)</h3>
      <p>The <strong>Internet</strong> is the world&rsquo;s largest, publicly accessible computer network connecting millions of private, public, academic, commercial, and government networks across the globe using TCP/IP protocol. It is popularly described as the <em>&ldquo;network of networks&rdquo;</em>.</p>
      <ul>
        <li><strong>No Central Governing Body:</strong> No single government or entity owns or governs the Internet. Anyone can access it through an <strong>Internet Service Provider (ISP)</strong> such as Nepal Telecom (NTC), WorldLink, Vianet, or CGnet in Nepal.</li>
        <li><strong>Core Services of the Internet:</strong>
          <ul>
            <li><strong>World Wide Web (WWW):</strong> System of interlinked hypertext documents and multimedia accessed via web browsers (e.g., Chrome, Firefox, Edge, Safari).</li>
            <li><strong>Electronic Mail (E-mail):</strong> Instant sending and receiving of digital messages across mail servers using SMTP (outgoing) and POP3/IMAP (incoming) protocols.</li>
            <li><strong>Telnet &amp; Remote Access:</strong> Logging into and executing commands on distant host computers remotely (e.g., AnyDesk, TeamViewer, SSH).</li>
            <li><strong>IRC &amp; Instant Messaging:</strong> Real-time text, voice, and video chat between online users.</li>
            <li><strong>File Transfer:</strong> Downloading and uploading high-volume files and data packets.</li>
            <li><strong>E-Commerce:</strong> Online buying and selling of goods and digital services (e.g., Daraz, Hamrobazar, eBay, Amazon).</li>
          </ul>
        </li>
      </ul>

      <figure class="note-figure">
        <img src="assets/images/class 10 chapter 1/Internet.png" alt="Shows Accessing of the Internet" class="note-figure-img">
        <figcaption class="note-caption">
          Figure 1.31: Accessing the Internet &mdash; Clients Connecting to Global Web Servers via Routers and ISPs
        </figcaption>
      </figure>

      <h3>1.11.2 Intranet (Private Enterprise Network)</h3>
      <p>An <strong>Intranet</strong> is a private, restricted computer network operated by an organization (such as a corporation, commercial bank, hospital, or school) accessible exclusively to authorized internal employees and staff members.</p>
      <ul>
        <li><strong>Security:</strong> Protected strictly from public internet threats by enterprise firewalls, encryption, and credentialed user authentication.</li>
        <li><strong>Use Cases:</strong> Distributing internal corporate news, employee payroll portals, internal policy documents, project management workflows, and confidential databases. Networking of computers among branches of a bank is an example of an intranet.</li>
      </ul>

      <h3>1.11.3 Extranet (Controlled Collaborative Network)</h3>
      <p>An <strong>Extranet</strong> is an extended private web portal that allows designated, authorized external parties &mdash; such as trusted business partners, suppliers, vendors, and valued corporate clients &mdash; controlled access to specific portions of an organization&rsquo;s internal intranet.</p>
      <ul>
        <li><strong>Security:</strong> Leverages secure Virtual Private Networks (VPNs), SSL/TLS encryption, and multi-factor authorization tokens.</li>
        <li><strong>Use Cases:</strong> Supply chain logistics, automated inventory reordering between a manufacturer and parts suppliers, and inter-bank ATM networks where a bank grants access to customers and partner banks.</li>
      </ul>

      <h3>Comprehensive Comparison: Internet vs. Intranet vs. Extranet</h3>
      <div class="table-responsive educational-table-wrapper">
        <table class="notes-table educational-structured-table">
          <thead>
            <tr>
              <th>Feature</th>
              <th>Internet</th>
              <th>Intranet</th>
              <th>Extranet</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Network Type</strong></td>
              <td>Public global network</td>
              <td>Strictly private internal network</td>
              <td>Controlled semi-private collaborative network</td>
            </tr>
            <tr>
              <td><strong>User Access</strong></td>
              <td>Accessible to anyone worldwide</td>
              <td>Strictly restricted to internal employees and staff</td>
              <td>Internal employees plus verified external business partners/vendors</td>
            </tr>
            <tr>
              <td><strong>Security Level</strong></td>
              <td>Lowest (public access; prone to attacks)</td>
              <td>Highest (protected behind enterprise firewalls)</td>
              <td>High (protected by firewalls, VPNs, and authentication)</td>
            </tr>
            <tr>
              <td><strong>Ownership</strong></td>
              <td>Not owned or governed by any single entity</td>
              <td>Owned and managed by a single organization</td>
              <td>Owned by one organization and shared contractually with partners</td>
            </tr>
            <tr>
              <td><strong>Scope &amp; Purpose</strong></td>
              <td>Global information sharing, commerce, and entertainment</td>
              <td>Secure internal collaboration and confidential file sharing</td>
              <td>B2B supply chain, partner logistics, and collaborative projects</td>
            </tr>
          </tbody>
        </table>
      </div>
  `
};

// Topic 12: 1.12 Chapter Recap & Summary Points
const topic12 = {
  title: "1.12 Chapter Recap & Summary Points",
  content: `
      <div class="callout callout-remember">
        <div class="callout-title">📝 CHAPTER 1 QUICK REVISION SUMMARY</div>
        <p>Core takeaway concepts to remember for examination and curriculum revision from <strong>Chapter 1: Computer Network and Communication</strong>:</p>
      </div>

      <ul style="line-height: 1.8;">
        <li><strong>Telecommunication</strong> is the exchange of information, signs, and messages over distant locations using electrical signals or electromagnetic waves.</li>
        <li>A <strong>Computer Network</strong> is an interconnection of two or more autonomous computing devices through wired or wireless transmission media to share hardware, software, data, and information.</li>
        <li><strong>Transmission Modes:</strong>
          <ul>
            <li><strong>Simplex:</strong> Strictly one-way / unidirectional (e.g., Radio and Television broadcasting).</li>
            <li><strong>Half-Duplex:</strong> Two-way alternating transmission, one direction at a time (e.g., Walkie-talkie).</li>
            <li><strong>Full-Duplex:</strong> Two-way simultaneous transmission in both directions (e.g., Telephone call, full-duplex Ethernet).</li>
          </ul>
        </li>
        <li><strong>Bandwidth &amp; Throughput:</strong> Bandwidth represents the maximum theoretical data transfer capacity of a channel (bps, Mbps, Gbps), whereas Throughput represents the actual volume of data transferred from source to destination per unit of time.</li>
        <li><strong>Guided Media (Wired):</strong> Physical conductors such as <strong>Unshielded Twisted Pair (UTP)</strong>, <strong>Shielded Twisted Pair (STP)</strong>, <strong>Coaxial Cable</strong>, and <strong>Optical Fiber Cable</strong> (which transmits light pulses at the speed of light via Total Internal Reflection).</li>
        <li><strong>Unguided Media (Wireless):</strong> Electromagnetic propagation through air or space, including <strong>Wi-Fi</strong> (2.4 GHz &amp; 5 GHz), <strong>Bluetooth</strong> (short-range WPAN), <strong>RFID</strong> (Radio Frequency Identification for smart tags/FASTag), and <strong>Communication Satellites</strong> in geostationary orbit.</li>
        <li><strong>Connectors:</strong> <strong>RJ-45</strong> (8-pin modular connector for twisted pair cables) and optical connectors (<strong>ST, SC, MT-RJ</strong>).</li>
        <li><strong>Networking Devices:</strong>
          <ul>
            <li><strong>Hub:</strong> Multiport physical layer repeater that broadcasts data indiscriminately to all ports.</li>
            <li><strong>Switch:</strong> Intelligent Layer 2 device that inspects destination MAC addresses and forwards packets directly to the recipient port.</li>
            <li><strong>Router:</strong> Intelligent Layer 3 internetworking device that connects different subnets using logical IP addresses.</li>
            <li><strong>Repeater:</strong> Regenerates and amplifies weakened signals across long cable lengths.</li>
            <li><strong>Bridge:</strong> Connects and partitions two LAN segments to filter network traffic.</li>
            <li><strong>Media Converter:</strong> Translates signals between copper electrical cables and optical fiber light pulses.</li>
          </ul>
        </li>
        <li><strong>Network Topologies:</strong>
          <ul>
            <li><strong>Bus Topology:</strong> Linear backbone cable with terminators at both ends; economical but single cable break halts entire network.</li>
            <li><strong>Ring Topology:</strong> Closed loop token-passing arrangement where each node acts as a repeater.</li>
            <li><strong>Star Topology:</strong> Most widely used LAN topology where each node connects individually to a central switch or hub; fault-tolerant and easy to troubleshoot.</li>
            <li><strong>Hybrid Topology:</strong> Combinations of two or more topologies (e.g., Star-Bus or Star-Ring) offering maximum flexibility.</li>
          </ul>
        </li>
        <li><strong>Network Types by Geographical Span:</strong>
          <ul>
            <li><strong>PAN:</strong> Personal area within 10 meters (Bluetooth, USB).</li>
            <li><strong>LAN:</strong> Small area like a room, building, or campus (1&ndash;2 km) with high data transfer rate.</li>
            <li><strong>MAN:</strong> City or metropolitan region (5&ndash;50 km) interconnecting multiple LANs.</li>
            <li><strong>WAN:</strong> Worldwide or nationwide network interconnecting LANs and MANs across countries (e.g., the Internet).</li>
          </ul>
        </li>
        <li><strong>Network Architectures:</strong>
          <ul>
            <li><strong>Client-Server:</strong> Centralized model with dedicated server controlling resources and clients requesting services.</li>
            <li><strong>Peer-to-Peer (P2P):</strong> Decentralized model where all nodes have equal rights and share resources directly without a central server.</li>
          </ul>
        </li>
        <li><strong>IP Addressing:</strong>
          <ul>
            <li><strong>IPv4:</strong> 32-bit address written in dotted-decimal format (4 octets, 0&ndash;255), divided into Classes A, B, C, D, and E. Loopback address is <code>127.0.0.1</code>.</li>
            <li><strong>IPv6:</strong> 128-bit address written in 8 hexadecimal blocks separated by colons, solving IPv4 address depletion.</li>
          </ul>
        </li>
        <li><strong>Internet, Intranet, Extranet:</strong>
          <ul>
            <li><strong>Internet:</strong> Public global network accessible to anyone through an ISP.</li>
            <li><strong>Intranet:</strong> Private internal network restricted strictly to employees of an organization.</li>
            <li><strong>Extranet:</strong> Controlled private network accessible to employees plus verified external business partners/suppliers.</li>
          </ul>
        </li>
      </ul>
  `
};

// Topic 13: Textbook Exercise Solutions
const topic13 = ch1.topics[ch1.topics.length - 1];

// Assemble new topics array
const updatedTopics = [
  ...topic1_7,
  topic8,
  topic9,
  topic10,
  topic11,
  topic12,
  topic13
];

// Update ONLY ch1 in memory
allNotes.class10.computerScience[0] = {
  ...ch1,
  summary: "Comprehensive notes covering telecommunication concepts, computer networks, transmission media (guided & unguided), networking hardware devices, LAN topologies, network types (PAN, LAN, MAN, WAN), network architectures, IP addressing (IPv4 & IPv6), Internet/Intranet/Extranet, illustrated diagrams, chapter recap, and solved textbook exercises.",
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
console.log('SUCCESS: studywithankit/js/notes-data.js updated safely!');
