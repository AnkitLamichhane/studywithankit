const fs = require('fs');
const path = require('path');

const ch1Topics = [
  {
    title: "1.1 Introduction to Telecommunication",
    content: `
      <div class="callout callout-remember">
        <div class="callout-title">📌 DEFINITION OF TELECOMMUNICATION</div>
        <p><strong>Telecommunication</strong> is the transmission of signs, signals, messages, words, writings, images, sounds, or intelligence of any nature by wire, radio, optical, or other electromagnetic systems over significant distances.</p>
        <p>The word <em>telecommunication</em> is derived from the Greek prefix <strong>&ldquo;tele-&rdquo;</strong> (meaning distant or far off) and the Latin word <strong>&ldquo;communicare&rdquo;</strong> (meaning to share or impart).</p>
      </div>

      <p>In the modern digital era, telecommunication forms the backbone of global society, enabling instant data transmission across cities, countries, and continents. From early electromagnetic telegraphs and landline telephones to today&rsquo;s satellite constellations and gigabit fiber-optic networks, telecommunication enables personal communication, commercial finance, remote education, telemedicine, and national defense.</p>

      <figure class="note-figure">
        <img src="assets/images/class 10 chapter 1/communication.png" alt="Basic Model of Telecommunication and Data Communication System" class="note-figure-img">
        <figcaption class="note-caption">
          Figure 1.1: Basic Telecommunication &amp; Data Communication Model &mdash; Source/Transmitter, Channel/Medium, Receiver/Destination, and Governed by Protocols
        </figcaption>
      </figure>

      <h3>Core Elements of a Telecommunication &amp; Data Communication System:</h3>
      <div class="step-card-grid">
        <div class="step-card">
          <span class="step-badge">1</span>
          <span><strong>Sender (Transmitter / Source):</strong> The device that creates and sends the original message (e.g., computer, smartphone, camera, digital sensor). It encodes raw data into electrical or optical signals suitable for transmission.</span>
        </div>
        <div class="step-card">
          <span class="step-badge">2</span>
          <span><strong>Transmission Medium (Communication Channel):</strong> The physical pathway or electro-magnetic path over which the signal travels from sender to receiver (e.g., twisted pair cable, fiber-optic cable, radio waves, microwaves).</span>
        </div>
        <div class="step-card">
          <span class="step-badge">3</span>
          <span><strong>Receiver (Sink / Destination):</strong> The target device that receives incoming transmitted signals and decodes them back into user-understandable or computer-processable formats (e.g., destination workstation, printer, server, monitor).</span>
        </div>
        <div class="step-card">
          <span class="step-badge">4</span>
          <span><strong>Message (Data / Payload):</strong> The information or intelligence being transmitted, which can take various forms such as text, audio, still images, high-definition video, or binary file data.</span>
        </div>
        <div class="step-card">
          <span class="step-badge">5</span>
          <span><strong>Protocol:</strong> A formal set of standardized rules and conventions that govern data transmission, synchronization, error checking, and flow control between communicating devices.</span>
        </div>
      </div>

      <div class="callout callout-doyouknow">
        <div class="callout-title">💡 DID YOU KNOW?</div>
        <p>Without protocols, two interconnected devices would be like two people speaking completely different languages &mdash; they can establish a physical connection, but cannot comprehend or exchange meaningful information.</p>
      </div>
    `
  },
  {
    title: "1.2 Computer Network",
    content: `
      <div class="callout callout-remember">
        <div class="callout-title">📌 DEFINITION OF COMPUTER NETWORK</div>
        <p>A <strong>Computer Network</strong> is a collection of two or more autonomous computing devices (computers, servers, printers, mobile devices) interconnected through wired or wireless communication channels to share hardware, software, data, and information resources.</p>
      </div>

      <figure class="note-figure">
        <img src="assets/images/class 10 chapter 1/networking of computer.png" alt="Computer Network Interconnection" class="note-figure-img">
        <figcaption class="note-caption">
          Figure 1.2: Computer Network Architecture &mdash; Interconnected Workstations Sharing Central Storage, High-Speed Printers, and Applications
        </figcaption>
      </figure>

      <h3>Primary Objectives and Advantages of Computer Networks:</h3>
      <div class="step-card-grid">
        <div class="step-card">
          <span class="step-badge">1</span>
          <span><strong>Hardware Resource Sharing:</strong> Expensive hardware peripherals such as heavy-duty laser printers, network scanners, and large storage arrays can be shared by dozens of users, reducing hardware purchase costs.</span>
        </div>
        <div class="step-card">
          <span class="step-badge">2</span>
          <span><strong>Software &amp; License Sharing:</strong> Multi-user database systems, ERP platforms, and cloud applications can be installed on a central server, eliminating the need to install and license software on individual machines.</span>
        </div>
        <div class="step-card">
          <span class="step-badge">3</span>
          <span><strong>High Reliability &amp; Data Redundancy:</strong> Vital databases and files can be mirrored or replicated across multiple servers. If one server experiences a hardware failure, another system can instantly resume operations.</span>
        </div>
        <div class="step-card">
          <span class="step-badge">4</span>
          <span><strong>Instant Communication &amp; Collaboration:</strong> Users can collaborate in real time using email, instant messaging, file sharing, and video conferences regardless of physical location.</span>
        </div>
        <div class="step-card">
          <span class="step-badge">5</span>
          <span><strong>Centralized Management &amp; Security:</strong> Network administrators can deploy security policies, software updates, access permissions, and automated backups centrally from a server.</span>
        </div>
      </div>

      <h3>Disadvantages and Challenges of Computer Networks:</h3>
      <div class="step-card-grid">
        <div class="step-card">
          <span class="step-badge">⚠️</span>
          <span><strong>Security Threats:</strong> Interconnected computers are susceptible to viruses, malware, ransomware, unauthorized access, and hacking attacks across shared connections.</span>
        </div>
        <div class="step-card">
          <span class="step-badge">⚠️</span>
          <span><strong>Server Dependency &amp; Single Point of Failure:</strong> In centralized client-server networks, if the main central server or primary router fails, the entire network operations can grind to a halt.</span>
        </div>
        <div class="step-card">
          <span class="step-badge">⚠️</span>
          <span><strong>High Setup &amp; Maintenance Costs:</strong> Deploying managed switches, routers, firewalls, server hardware, cabling infrastructure, and hiring certified network engineers requires significant capital.</span>
        </div>
      </div>
    `
  },
  {
    title: "1.3 Telecommunications Terms",
    content: `
      <p>Data transmission across telecommunication channels is characterized by specific modes, signal parameters, and transmission metrics.</p>

      <h3>Modes of Data Transmission (Directionality):</h3>
      <div class="table-responsive educational-table-wrapper">
        <table class="notes-table educational-structured-table">
          <thead>
            <tr>
              <th>Transmission Mode</th>
              <th>Direction of Flow</th>
              <th>Description</th>
              <th>Standard Real-World Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Simplex Mode</strong></td>
              <td>Unidirectional (One-way only)</td>
              <td>Data travels strictly in one direction from transmitter to receiver. The receiver has no mechanism to send a reply back over the same link.</td>
              <td>Radio broadcasting (FM/AM), Television broadcasting, traditional Keyboard to CPU communication.</td>
            </tr>
            <tr>
              <td><strong>Half-Duplex Mode</strong></td>
              <td>Bidirectional (Two-way, but alternating)</td>
              <td>Both stations can transmit and receive data, but only one station can transmit at any given instant. When one station is transmitting, the other must listen.</td>
              <td>Walkie-talkie radios (requiring the speaker to release the transmit button or say &ldquo;Over&rdquo; before the other can speak).</td>
            </tr>
            <tr>
              <td><strong>Full-Duplex Mode</strong></td>
              <td>Bidirectional (Simultaneous two-way)</td>
              <td>Both connected stations can transmit and receive data simultaneously at the exact same moment without interference.</td>
              <td>Mobile telephone calls, modern full-duplex Ethernet switches, fiber-optic communication.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <figure class="note-figure">
        <img src="assets/images/class 10 chapter 1/radio broadcasting system.png" alt="Radio Broadcasting System representing Simplex Unidirectional Communication" class="note-figure-img">
        <figcaption class="note-caption">
          Figure 1.3: Radio Broadcasting System &mdash; Classic Simplex Mode (Unidirectional Signal Flow from Transmitter Tower to Receiving Sets)
        </figcaption>
      </figure>

      <h3>Essential Technical Terms in Telecommunications:</h3>
      <div class="step-card-grid">
        <div class="step-card">
          <span class="step-badge">📶</span>
          <span><strong>Bandwidth:</strong> The maximum data-carrying capacity of a communication channel per unit of time. In analog systems, it is measured in Hertz (Hz, kHz, MHz); in digital communication, it is measured in bits per second (bps, Mbps, Gbps).</span>
        </div>
        <div class="step-card">
          <span class="step-badge">⚡</span>
          <span><strong>Transmission Speed (Bit Rate):</strong> The rate at which binary data (bits) is transmitted through a communication channel, typically quantified in bits per second (bps), kilobits per second (Kbps), megabits per second (Mbps), or gigabits per second (Gbps).</span>
        </div>
        <div class="step-card">
          <span class="step-badge">📊</span>
          <span><strong>Baud Rate:</strong> The number of signal state transitions or symbol changes per second in a communication line. While bit rate measures raw binary digits per second, baud rate measures physical modulation events.</span>
        </div>
        <div class="step-card">
          <span class="step-badge">📉</span>
          <span><strong>Attenuation:</strong> The gradual loss of signal strength, amplitude, and energy as an electromagnetic signal travels through a physical transmission medium over distance. Repeaters or amplifiers are placed at regular intervals to regenerate attenuated signals.</span>
        </div>
        <div class="step-card">
          <span class="step-badge">🔊</span>
          <span><strong>Noise &amp; Distortion:</strong> Unwanted external electrical or electromagnetic interference (such as lightning, electromagnetic induction from power lines, and crosstalk between adjacent cables) that degrades signal fidelity.</span>
        </div>
        <div class="step-card">
          <span class="step-badge">🔄</span>
          <span><strong>Modulation &amp; Demodulation:</strong> <em>Modulation</em> is the process of converting digital pulses from a computer into analog carrier signals suitable for telephone or cable lines. <em>Demodulation</em> is the reverse process of converting incoming analog carrier waves back into digital binary pulses. This combined task is performed by a <strong>MODEM</strong> (Modulator-Demodulator).</span>
        </div>
      </div>
    `
  },
  {
    title: "1.4 Communication Channel/Media",
    content: `
      <p>A <strong>communication channel</strong> (or transmission medium) is the physical or wireless pathway through which data travels between communicating devices. Transmission media are broadly categorized into two fundamental groups:</p>
      <ul>
        <li><strong>Guided Media (Bounded / Wired Media):</strong> Physical conductors that direct and constrain signals along a narrow physical path.</li>
        <li><strong>Unguided Media (Unbounded / Wireless Media):</strong> Electromagnetic signals propagating freely through the air, atmosphere, or vacuum without physical conduits.</li>
      </ul>

      <h3>A. Guided (Bounded / Wired) Transmission Media:</h3>

      <h4>1. Twisted Pair Cable</h4>
      <p>Consists of pairs of insulated copper wires twisted together in a helical spiral. The twisting design cancels out electromagnetic interference (EMI) from outside sources and crosstalk from adjacent wire pairs.</p>
      <ul>
        <li><strong>Unshielded Twisted Pair (UTP):</strong> Consists of color-coded twisted pairs encased in a simple flexible plastic sheath without metallic shielding. Highly economical, lightweight, and universally adopted for indoor office LANs (Categories: Cat5e, Cat6, Cat6a). Maximum recommended cable segment length without repeaters is 100 meters.</li>
        <li><strong>Shielded Twisted Pair (STP):</strong> Incorporates a protective aluminum foil wrap or braided metallic shielding around each pair or around the entire wire bundle. Designed for industrial installations and environments subject to severe electromagnetic noise.</li>
      </ul>

      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1rem; margin: 1rem 0;">
        <figure class="note-figure">
          <img src="assets/images/class 10 chapter 1/UTP_cable_wiki.jpg" alt="Unshielded Twisted Pair UTP Cable showing 4 Twisted Pairs of Copper Wires" class="note-figure-img">
          <figcaption class="note-caption">
            Figure 1.4: Unshielded Twisted Pair (UTP) Cable &mdash; Flexible 4-Pair Copper Wire for Standard Ethernet LANs
          </figcaption>
        </figure>
        <figure class="note-figure">
          <img src="assets/images/class 10 chapter 1/stp cable.png" alt="Shielded Twisted Pair STP Cable showing Metallic Foil Shielding" class="note-figure-img">
          <figcaption class="note-caption">
            Figure 1.5: Shielded Twisted Pair (STP) Cable &mdash; Protective Metallic Foil Shielding to Eliminate Heavy Industrial Noise
          </figcaption>
        </figure>
      </div>

      <h4>2. Coaxial Cable</h4>
      <p>Consists of a central solid or stranded copper core conductor surrounded by a thick dielectric insulating layer, a woven metallic shielding mesh (ground conductor), and an outer protective PVC jacket. It supports higher bandwidth than twisted pair over moderate distances and is widely utilized in Cable Television (CATV) distribution and broadband cable modems.</p>

      <h4>3. Fiber Optic Cable</h4>
      <p>Transmits data in the form of modulated pulses of light (photons) through microscopic strands of ultra-pure silica glass or optical-grade polymers. Data transmission operates strictly on the physical optical principle of <strong>Total Internal Reflection (TIR)</strong>.</p>
      <div class="step-card-grid">
        <div class="step-card">
          <span class="step-badge">🔹</span>
          <span><strong>Core:</strong> Ultra-thin inner glass or plastic cylinder where light travels.</span>
        </div>
        <div class="step-card">
          <span class="step-badge">🔹</span>
          <span><strong>Cladding:</strong> Optical layer surrounding the core with a slightly lower refractive index, causing light rays to continuously reflect back into the core.</span>
        </div>
        <div class="step-card">
          <span class="step-badge">🔹</span>
          <span><strong>Buffer Coating &amp; Outer Jacket:</strong> Tough protective layers of aramid yarn (Kevlar) and polyurethane that resist physical abrasions, moisture, and mechanical strain.</span>
        </div>
      </div>

      <figure class="note-figure">
        <img src="assets/images/class 10 chapter 1/fibre optic cable.png" alt="Fiber Optic Cable Construction showing Core, Cladding, Buffer and Outer Jacket" class="note-figure-img">
        <figcaption class="note-caption">
          Figure 1.6: Fiber Optic Cable Internal Structure &mdash; Core, Optical Cladding, Buffer Coating, and Outer Jacket
        </figcaption>
      </figure>

      <div class="callout callout-remember">
        <div class="callout-title">⭐ KEY ADVANTAGES OF FIBER OPTIC CABLE</div>
        <ul>
          <li><strong>Massive Bandwidth:</strong> Capable of transmitting tens of gigabits and terabits of data per second over single strands.</li>
          <li><strong>Immunity to Electromagnetic Interference (EMI):</strong> Because it transmits photons (light) rather than electrical currents, it is completely immune to electrical noise, power line surges, and lightning.</li>
          <li><strong>Low Attenuation:</strong> Signals can travel tens of kilometers across cities and oceans without requiring intermediate signal repeaters.</li>
          <li><strong>High Security:</strong> Extremely difficult to tap or intercept physically without breaking the glass core and triggering alarms.</li>
        </ul>
      </div>

      <h3>B. Unguided (Unbounded / Wireless) Transmission Media:</h3>

      <h4>1. Radio Waves &amp; Microwaves</h4>
      <p><strong>Radio waves</strong> (3 kHz to 1 GHz) propagate omnidirectionally in all directions and penetrate through office walls, making them ideal for AM/FM radio broadcasting, cordless phones, and Wi-Fi networks. <strong>Microwaves</strong> (1 GHz to 300 GHz) follow strictly unidirectional, line-of-sight propagation paths. Terrestrial microwave links use parabolic dish antennas mounted on high towers spaced 30 to 50 km apart due to the curvature of the Earth.</p>

      <h4>2. Bluetooth Wireless Technology</h4>
      <p>Bluetooth is a low-power, short-range wireless radio technology operating in the globally unlicensed <strong>2.4 GHz ISM</strong> (Industrial, Scientific, and Medical) band. It allows autonomous devices within a range of approximately 10 meters to spontaneously establish ad-hoc Personal Area Networks (WPAN) for voice and data exchange.</p>

      <figure class="note-figure">
        <img src="assets/images/class 10 chapter 1/bluetooth data transfer.png" alt="Bluetooth Wireless Data Transfer between Mobile Devices" class="note-figure-img">
        <figcaption class="note-caption">
          Figure 1.7: Bluetooth Wireless Data Transfer &mdash; Short-Range Ad-Hoc PAN Connection Between Smartphones, Tablets &amp; Peripherals
        </figcaption>
      </figure>

      <h4>3. Satellite Communication</h4>
      <p>Satellite communication utilizes artificial satellites orbiting the Earth (primarily in Geostationary Orbit at approximately 35,786 km above the equator, as well as modern Low-Earth Orbit constellations) as active microwave relay stations. A ground transmission station transmits an <strong>uplink</strong> signal to the satellite. The satellite&rsquo;s onboard <strong>transponder</strong> receives the incoming signal, amplifies it, translates its frequency to avoid interference, and transmits it back to ground earth stations as a <strong>downlink</strong> broadcast.</p>

      <figure class="note-figure">
        <img src="assets/images/class 10 chapter 1/satellite communication.png" alt="Satellite Communication System Architecture with Uplink, Transponder, and Downlink" class="note-figure-img">
        <figcaption class="note-caption">
          Figure 1.8: Satellite Communication System &mdash; Earth Ground Stations, Uplink Microwave Transmission, Satellite Transponder, and Downlink Broadcast
        </figcaption>
      </figure>

      <h4>4. RFID (Radio Frequency Identification)</h4>
      <p><strong>RFID</strong> is a contactless wireless technology that uses radio frequency electromagnetic fields to automatically identify, locate, and read data stored on microchip tags attached to objects, animals, or vehicles.</p>
      <ul>
        <li><strong>RFID Tag:</strong> Consists of an integrated microchip circuit and an embedded antenna coil. Tags may be <em>passive</em> (powered inductively by the reader&rsquo;s incoming RF field, requiring no internal battery) or <em>active</em> (equipped with an onboard battery for extended read ranges).</li>
        <li><strong>RFID Reader:</strong> A transceiver connected to an antenna that emits radio interrogation pulses and decodes backscatter signals returned by nearby RFID tags.</li>
      </ul>

      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1rem; margin: 1rem 0;">
        <figure class="note-figure">
          <img src="assets/images/class 10 chapter 1/rfid process.png" alt="RFID Process showing Tag, Reader Antenna, Transceiver and Computer Database" class="note-figure-img">
          <figcaption class="note-caption">
            Figure 1.9: RFID Communication Process &mdash; Contactless Identification and Data Capture via Radio Frequency Fields
          </figcaption>
        </figure>
        <figure class="note-figure">
          <img src="assets/images/class 10 chapter 1/fastag.png" alt="FASTag Electronic Toll Collection Vehicle Windshield Tag" class="note-figure-img">
          <figcaption class="note-caption">
            Figure 1.10: FASTag Electronic Toll Collection System &mdash; Practical Real-World Application of RFID for Seamless Highway Toll Automation
          </figcaption>
        </figure>
      </div>

      <div class="callout callout-quickcheck">
        <div class="callout-title">🚗 PRACTICAL APPLICATION: FASTAG</div>
        <p><strong>FASTag</strong> is an electronic toll collection system that utilizes passive RFID technology affixed to a vehicle&rsquo;s windshield. As the vehicle cruises through a toll plaza without stopping, toll sensors read the tag and automatically deduct toll fees from the linked bank account, eliminating traffic bottlenecks.</p>
      </div>
    `
  },
  {
    title: "1.5 Connector",
    content: `
      <p>A <strong>network connector</strong> is a physical electro-mechanical coupling device used to terminate network cabling and interface cables with network cards (NICs), switches, patch panels, and routers. Connectors ensure reliable physical alignment and signal conductivity.</p>

      <h3>1. RJ-45 Connector (Registered Jack 45):</h3>
      <p>The <strong>RJ-45</strong> connector is the universally standardized 8-pin / 8-conductor (8P8C) modular plastic plug used to terminate 4-pair unshielded and shielded twisted pair Ethernet cables (such as Cat5e and Cat6).</p>
      <ul>
        <li>Features 8 gold-plated metallic contact pins that pierce into the copper wire cores during crimping.</li>
        <li>Equipped with an integrated plastic retention clip that clicks firmly into place inside the RJ-45 socket of network cards, switches, and modems.</li>
        <li>Follows standard color-coding specifications defined by TIA/EIA: <strong>T568A</strong> and <strong>T568B</strong>.</li>
      </ul>

      <figure class="note-figure">
        <img src="assets/images/class 10 chapter 1/rj45.png" alt="RJ-45 Modular Connector Plug with 8 Gold Plated Contacts" class="note-figure-img">
        <figcaption class="note-caption">
          Figure 1.11: RJ-45 Modular Connector &mdash; Standard 8P8C Modular Plug for Twisted Pair Ethernet Cabling
        </figcaption>
      </figure>

      <h3>2. Fiber Optic Connectors:</h3>
      <p>Fiber optic connectors are precision-engineered couplings designed to align microscopic fiber cores (often only 9 to 50 micrometers in diameter) with laser transmitters and photodiode receivers with minimal light loss (attenuation). Key industry standards include:</p>
      <div class="step-card-grid">
        <div class="step-card">
          <span class="step-badge">ST</span>
          <span><strong>ST (Straight Tip):</strong> Utilizes a spring-loaded bayonet twist-lock coupling mechanism; commonly seen in legacy multi-mode networks.</span>
        </div>
        <div class="step-card">
          <span class="step-badge">SC</span>
          <span><strong>SC (Subscriber Connector / Square Connector):</strong> Uses an intuitive push-pull latching mechanism that prevents accidental disconnects; standard in gigabit optical links.</span>
        </div>
        <div class="step-card">
          <span class="step-badge">FC</span>
          <span><strong>FC (Ferrule Connector):</strong> Features a threaded screw-on metal barrel designed for environments subject to high mechanical vibration.</span>
        </div>
        <div class="step-card">
          <span class="step-badge">LC</span>
          <span><strong>LC (Lucent Connector / Little Connector):</strong> A small form-factor optical connector with a secure latching clip, widely used in high-density data center network switches.</span>
        </div>
      </div>

      <figure class="note-figure">
        <img src="assets/images/class 10 chapter 1/fibre optic connectors.png" alt="Fiber Optic Connectors showing ST, SC, FC, and LC connectors" class="note-figure-img">
        <figcaption class="note-caption">
          Figure 1.12: Optical Fiber Connectors &mdash; Common Industry Standards: ST (Bayonet), SC (Push-Pull), FC (Threaded), and LC (Small Form Factor)
        </figcaption>
      </figure>

      <div class="callout callout-doyouknow">
        <div class="callout-title">💡 OTHER COMMON CONNECTORS</div>
        <p><strong>BNC (Bayonet Neill-Concelman):</strong> Used to terminate coaxial cables in 10BASE2 legacy Ethernet networks and CCTV security systems.<br>
        <strong>RJ-11:</strong> A smaller 4-conductor modular jack used for standard analog landline telephones.</p>
      </div>
    `
  },
  {
    title: "1.6 Networking Devices",
    content: `
      <p>Networking devices are specialized hardware units that connect computers, amplify or convert signals, isolate network traffic, and route data packets between disparate network segments.</p>

      <h3>Key Hardware Networking Devices:</h3>

      <h4>1. Media Converter</h4>
      <p>A <strong>Media Converter</strong> is a networking device that translates signals between differing physical media types &mdash; most commonly interconnecting copper twisted-pair Ethernet cables (with RJ-45 jacks) and high-speed optical fiber links without altering the higher-layer protocols.</p>

      <figure class="note-figure">
        <img src="assets/images/class 10 chapter 1/media convertor.png" alt="Fiber to Copper Media Converter Device" class="note-figure-img">
        <figcaption class="note-caption">
          Figure 1.13: Media Converter &mdash; Seamlessly Bridging Twisted Pair Copper Ethernet and High-Speed Optical Fiber
        </figcaption>
      </figure>

      <h4>2. Network Hub</h4>
      <p>A <strong>Hub</strong> is a basic multi-port physical layer (Layer 1) connecting device. When a data packet arrives at any port, the hub indiscriminately amplifies and <em>broadcasts</em> the copy of that signal to <strong>all other connected ports</strong>, regardless of the intended destination node.</p>
      <ul>
        <li>All connected devices share the same single <strong>collision domain</strong> and bandwidth.</li>
        <li>Considered an &ldquo;unintelligent&rdquo; device because it does not inspect MAC addresses.</li>
      </ul>

      <figure class="note-figure">
        <img src="assets/images/class 10 chapter 1/hub_wiki.jpg" alt="Ethernet Multi-Port Hub Device" class="note-figure-img">
        <figcaption class="note-caption">
          Figure 1.14: Network Hub &mdash; Multi-Port Physical Layer Repeater that Broadcasts Traffic to All Attached Nodes
        </figcaption>
      </figure>

      <h4>3. Network Switch</h4>
      <p>A <strong>Switch</strong> is an intelligent Data Link layer (Layer 2) multi-port device. Unlike a hub, a switch maintains an internal <strong>MAC Address Table (CAM Table)</strong>. When a frame arrives, the switch inspects the destination hardware MAC address and forwards the frame <strong>strictly to the specific port</strong> where the target recipient resides.</p>
      <ul>
        <li>Provides dedicated bandwidth for every individual port.</li>
        <li>Eliminates packet collisions by isolating each port into its own independent collision domain.</li>
      </ul>

      <figure class="note-figure">
        <img src="assets/images/class 10 chapter 1/switch_wiki.jpg" alt="Intelligent Network Switch Device" class="note-figure-img">
        <figcaption class="note-caption">
          Figure 1.15: Network Switch &mdash; Intelligent Packet Switching Device that Forwards Data Frames based on Hardware MAC Addresses
        </figcaption>
      </figure>

      <h4>4. Network Router</h4>
      <p>A <strong>Router</strong> is an advanced Network layer (Layer 3) internetworking device that connects two or more logically distinct subnets or completely different network types (such as connecting a school LAN to the global Internet).</p>
      <ul>
        <li>Inspects logical <strong>IP addresses</strong> in packet headers.</li>
        <li>Maintains dynamic <strong>Routing Tables</strong> and uses routing algorithms to determine the most efficient, cost-effective path across interconnected networks.</li>
      </ul>

      <figure class="note-figure">
        <img src="assets/images/class 10 chapter 1/router wiki.JPG" alt="Commercial Network Router Device" class="note-figure-img">
        <figcaption class="note-caption">
          Figure 1.16: Network Router &mdash; Layer 3 Device Directing Data Packets between Dissimilar Networks via Logical IP Routing
        </figcaption>
      </figure>

      <h4>5. Network Repeater</h4>
      <p>A <strong>Repeater</strong> operates at the Physical layer (Layer 1) to overcome signal attenuation. As electrical or optical signals travel long distances through transmission lines, they lose amplitude and accumulate noise. A repeater captures the degraded signal, cleans noise, regenerates the signal to its original strength and waveform, and retransmits it down the cable run.</p>

      <figure class="note-figure">
        <img src="assets/images/class 10 chapter 1/repeater.png" alt="Signal Regeneration by Network Repeater" class="note-figure-img">
        <figcaption class="note-caption">
          Figure 1.17: Network Repeater &mdash; Regenerating Weakened Attenuated Signals to Extend Physical Transmission Reach
        </figcaption>
      </figure>

      <h4>6. Network Bridge</h4>
      <p>A <strong>Bridge</strong> is a Layer 2 device that partitions a large, heavily congested LAN into two separate logical segments. It monitors incoming MAC addresses and prevents local intra-segment traffic from unnecessarily spilling over into the adjacent segment, effectively reducing overall network traffic and isolating collision domains.</p>

      <figure class="note-figure">
        <img src="assets/images/class 10 chapter 1/bridge.png" alt="Network Bridge Connecting Two LAN Segments" class="note-figure-img">
        <figcaption class="note-caption">
          Figure 1.18: Network Bridge &mdash; Segmenting Local Networks to Filter Traffic and Control Collision Domains
        </figcaption>
      </figure>

      <h3>Comparative Summary of Core Networking Devices:</h3>
      <div class="table-responsive educational-table-wrapper">
        <table class="notes-table educational-structured-table">
          <thead>
            <tr>
              <th>Device</th>
              <th>OSI Operating Layer</th>
              <th>Addressing Employed</th>
              <th>Intelligence Level</th>
              <th>Key Network Function</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Repeater</strong></td>
              <td>Layer 1 (Physical)</td>
              <td>None (Raw bits)</td>
              <td>Unintelligent</td>
              <td>Regenerates and amplifies attenuated signals across long cables.</td>
            </tr>
            <tr>
              <td><strong>Hub</strong></td>
              <td>Layer 1 (Physical)</td>
              <td>None</td>
              <td>Unintelligent</td>
              <td>Broadcasts all incoming electrical signals to every connected port.</td>
            </tr>
            <tr>
              <td><strong>Bridge</strong></td>
              <td>Layer 2 (Data Link)</td>
              <td>MAC Address</td>
              <td>Moderate</td>
              <td>Divides a single large LAN into two filtered collision-free segments.</td>
            </tr>
            <tr>
              <td><strong>Switch</strong></td>
              <td>Layer 2 (Data Link)</td>
              <td>MAC Address</td>
              <td>Intelligent</td>
              <td>Multi-port filtering and forwarding of frames to specific destination ports.</td>
            </tr>
            <tr>
              <td><strong>Router</strong></td>
              <td>Layer 3 (Network)</td>
              <td>IP Address</td>
              <td>Highly Intelligent</td>
              <td>Connects distinct subnets/networks and finds the optimal routing path.</td>
            </tr>
          </tbody>
        </table>
      </div>
    `
  },
  {
    title: "1.7 Network Topology (LAN TOPOLOGY)",
    content: `
      <div class="callout callout-remember">
        <div class="callout-title">📌 DEFINITION OF NETWORK TOPOLOGY</div>
        <p><strong>Network Topology</strong> refers to the geometric arrangement, physical layout, or logical pattern in which computing nodes, workstations, and communication links are interconnected in a local area network (LAN).</p>
      </div>

      <p>Network topology is divided into two aspects: <strong>Physical Topology</strong> (the actual physical layout of cables and devices) and <strong>Logical Topology</strong> (the path that data signals follow through the network).</p>

      <h3>Standard LAN Topologies:</h3>

      <h4>1. Bus Topology</h4>
      <p>In a <strong>Bus Topology</strong>, all workstations and network nodes are connected in a linear sequence to a single continuous shared communication cable called the <strong>backbone (or trunk)</strong> using drop lines and BNC T-connectors. Special electrical resistors called <strong>terminators</strong> are installed at both ends of the backbone to absorb signal energy and prevent signal bounce (reflection).</p>
      <ul>
        <li><strong>Advantages:</strong> Requires minimal cabling, simple to configure, very cost-effective for small temporary LANs.</li>
        <li><strong>Disadvantages:</strong> If the central backbone cable breaks or a terminator fails, the entire network goes down. Difficult to isolate faults.</li>
      </ul>

      <figure class="note-figure">
        <img src="assets/images/class 10 chapter 1/bustopology.png" alt="Linear Bus Topology Diagram showing central backbone and terminators" class="note-figure-img">
        <figcaption class="note-caption">
          Figure 1.19: Bus Topology &mdash; Linear Configuration with Single Shared Backbone Terminated at Both Ends
        </figcaption>
      </figure>

      <h4>2. Ring Topology</h4>
      <p>In a <strong>Ring Topology</strong>, each computer node is connected directly to exactly two adjacent neighbors, forming a continuous closed circular loop. Data circulates unidirectionally around the ring from node to node in a token-passing sequence until it reaches the intended recipient.</p>
      <ul>
        <li><strong>Advantages:</strong> Equal access for all nodes; predictable performance even under heavy network utilization.</li>
        <li><strong>Disadvantages:</strong> A break in any single cable connection or failure of any single workstation disables the entire communication ring (unless a redundant dual-ring is used).</li>
      </ul>

      <figure class="note-figure">
        <img src="assets/images/class 10 chapter 1/ring topology(pynet labs).webp" alt="Ring Topology Diagram with circular node connections" class="note-figure-img">
        <figcaption class="note-caption">
          Figure 1.20: Ring Topology &mdash; Closed Loop Configuration with Predictable Token-Passing Mechanism
        </figcaption>
      </figure>

      <h4>3. Star Topology</h4>
      <p>In a <strong>Star Topology</strong>, every workstation and network device is connected through an individual dedicated point-to-point cable directly to a centralized connecting device &mdash; typically a network <strong>Switch</strong> or <strong>Hub</strong>. This is the most prevalent topology in modern commercial and school LANs.</p>
      <ul>
        <li><strong>Advantages:</strong> High fault tolerance &mdash; if a single cable breaks or a workstation fails, only that single device goes offline while the rest of the network continues uninterrupted. Extremely easy to troubleshoot and expand.</li>
        <li><strong>Disadvantages:</strong> Total dependency on the central switch &mdash; if the central switch fails, the entire network shuts down. Requires significantly more cable length than bus topology.</li>
      </ul>

      <figure class="note-figure">
        <img src="assets/images/class 10 chapter 1/startopology_pynetlabs.webp" alt="Star Topology Diagram showing central switch connecting peripheral workstations" class="note-figure-img">
        <figcaption class="note-caption">
          Figure 1.21: Star Topology &mdash; Dedicated Radial Cable Links Connecting Workstations to a Central Switch
        </figcaption>
      </figure>

      <h4>4. Mesh Topology</h4>
      <p>In a full <strong>Mesh Topology</strong>, every computer node has a dedicated, direct point-to-point physical link to every other computer in the network. For a network with \( n \) nodes, the total number of physical links required is given by the formula:</p>
      <div style="text-align: center; font-size: 1.2rem; font-weight: bold; margin: 0.75rem 0; color: var(--primary);">
        Number of physical links = \(\frac{n(n - 1)}{2}\)
      </div>
      <ul>
        <li><strong>Advantages:</strong> Superior fault tolerance, zero traffic contention, robust security and privacy.</li>
        <li><strong>Disadvantages:</strong> Extremely expensive cabling, high port requirements, and complex installation.</li>
      </ul>

      <h4>5. Tree Topology (Hierarchical Topology)</h4>
      <p>Integrates multiple star topologies together along a central linear bus backbone cable. Workstations branch out hierarchically like limbs of a tree, forming parent-child device relationships.</p>

      <h4>6. Hybrid Topology</h4>
      <p>A <strong>Hybrid Topology</strong> is an architectural combination of two or more fundamentally different network topologies (such as Star-Bus, Star-Ring, or Mesh-Star) engineered to harness the specific advantages of each layout while mitigating their limitations.</p>

      <figure class="note-figure">
        <img src="assets/images/class 10 chapter 1/hybrid topology(pynetlabs).webp" alt="Hybrid Network Topology combining Star and Bus topologies" class="note-figure-img">
        <figcaption class="note-caption">
          Figure 1.22: Hybrid Network Topology &mdash; Scalable Enterprise Architecture Combining Star Clusters over a High-Speed Backbone
        </figcaption>
      </figure>

      <h3>Comprehensive Comparison of Network Topologies:</h3>
      <div class="table-responsive educational-table-wrapper">
        <table class="notes-table educational-structured-table">
          <thead>
            <tr>
              <th>Topology</th>
              <th>Cable Requirement</th>
              <th>Installation Cost</th>
              <th>Fault Isolation</th>
              <th>Impact of Single Cable Break</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Bus</strong></td>
              <td>Very Low</td>
              <td>Very Low</td>
              <td>Difficult</td>
              <td>Entire network is crippled.</td>
            </tr>
            <tr>
              <td><strong>Ring</strong></td>
              <td>Moderate</td>
              <td>Moderate</td>
              <td>Difficult</td>
              <td>Entire ring fails (in single-ring design).</td>
            </tr>
            <tr>
              <td><strong>Star</strong></td>
              <td>High</td>
              <td>Moderate to High</td>
              <td>Very Easy</td>
              <td>Only that individual device is disconnected; others unaffected.</td>
            </tr>
            <tr>
              <td><strong>Mesh</strong></td>
              <td>Extremely High</td>
              <td>Extremely High</td>
              <td>Easy</td>
              <td>No impact; alternate direct links seamlessly route traffic.</td>
            </tr>
            <tr>
              <td><strong>Hybrid</strong></td>
              <td>High</td>
              <td>High</td>
              <td>Easy</td>
              <td>Isolated strictly to the affected local cluster.</td>
            </tr>
          </tbody>
        </table>
      </div>
    `
  },
  {
    title: "1.8 Types of Computer Network",
    content: `
      <p>Computer networks are formally classified on the basis of their <strong>geographical coverage</strong>, physical reach, administrative ownership, and transmission speed into four principal categories:</p>

      <div class="step-card-grid">
        <div class="step-card">
          <span class="step-badge">PAN</span>
          <span><strong>PAN (Personal Area Network):</strong>
            <ul>
              <li><strong>Geographical Span:</strong> Confined within an individual&rsquo;s immediate workspace, typically up to <strong>10 meters (33 feet)</strong>.</li>
              <li><strong>Key Technologies:</strong> Bluetooth, Zigbee, NFC, USB, Wi-Fi Direct.</li>
              <li><strong>Common Use:</strong> Wirelessly interconnecting a laptop, wireless headset, smartphone, smartwatch, and digital tablet.</li>
            </ul>
          </span>
        </div>
        <div class="step-card">
          <span class="step-badge">LAN</span>
          <span><strong>LAN (Local Area Network):</strong>
            <ul>
              <li><strong>Geographical Span:</strong> Spans a localized physical area such as a single classroom, computer lab, office building, or school campus (up to <strong>1 to 2 kilometers</strong>).</li>
              <li><strong>Key Technologies:</strong> High-speed Ethernet (Cat6, 1000BASE-T) and Wi-Fi (IEEE 802.11).</li>
              <li><strong>Characteristics:</strong> Privately owned and controlled; exhibits ultra-high data transmission speeds (100 Mbps to 10 Gbps) and very low propagation delay and error rates.</li>
            </ul>
          </span>
        </div>
        <div class="step-card">
          <span class="step-badge">MAN</span>
          <span><strong>MAN (Metropolitan Area Network):</strong>
            <ul>
              <li><strong>Geographical Span:</strong> Covers an entire municipality, metropolitan city, or district (ranging from <strong>5 kilometers to 50 kilometers</strong>).</li>
              <li><strong>Key Technologies:</strong> High-capacity optical fiber ring backbones, Cable TV coaxial distribution networks, and WiMAX.</li>
              <li><strong>Examples:</strong> City-wide municipal government network, Cable Television distribution network in Kathmandu Valley, inter-branch university campus connections.</li>
            </ul>
          </span>
        </div>
        <div class="step-card">
          <span class="step-badge">WAN</span>
          <span><strong>WAN (Wide Area Network):</strong>
            <ul>
              <li><strong>Geographical Span:</strong> Crosses broad regional, national, continental, or global boundaries.</li>
              <li><strong>Key Technologies:</strong> Undersea fiber-optic submarine cables, communication satellites, telecommunication microwave relays, and public telephone networks.</li>
              <li><strong>Examples:</strong> The worldwide <strong>Internet</strong>, international airline reservation systems (Amadeus), and global banking interbank networks (SWIFT).</li>
            </ul>
          </span>
        </div>
      </div>

      <h3>Comparison Table: PAN vs. LAN vs. MAN vs. WAN:</h3>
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
              <td>Within 10 meters</td>
              <td>Single room/building (up to 1–2 km)</td>
              <td>Entire city (5–50 km)</td>
              <td>Country, continent, globe</td>
            </tr>
            <tr>
              <td><strong>Data Transfer Speed</strong></td>
              <td>Moderate (1–3 Mbps)</td>
              <td>Ultra-High (100 Mbps–10 Gbps)</td>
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
              <td>Public utility / ISP consortium</td>
              <td>Distributed multiple telecom ISPs</td>
            </tr>
            <tr>
              <td><strong>Transmission Media</strong></td>
              <td>Bluetooth, USB, NFC</td>
              <td>UTP, STP, Wi-Fi</td>
              <td>Fiber Optic, Coaxial cable</td>
              <td>Submarine fiber cables, Satellites</td>
            </tr>
          </tbody>
        </table>
      </div>
    `
  },
  {
    title: "1.9 Networking Architecture",
    content: `
      <p><strong>Network Architecture</strong> defines the structural design, communication protocols, and division of computational responsibilities among computing nodes participating in the network. There are two primary architectural paradigms:</p>

      <h3>1. Client-Server Architecture (Centralized Model):</h3>
      <p>In a <strong>Client-Server Network</strong>, computing roles are strictly differentiated into two types of machines:</p>
      <ul>
        <li><strong>Server:</strong> A high-performance, robust computer equipped with high-speed processors, large RAM, and fault-tolerant storage. It acts as a central repository providing services such as file storage, user authentication, security enforcement, web hosting, and database queries.</li>
        <li><strong>Client:</strong> Workstations or personal computers used by end users to send service requests over the network to the server and display the returned results.</li>
      </ul>

      <div class="step-card-grid">
        <div class="step-card">
          <span class="step-badge">✔️</span>
          <span><strong>Advantages:</strong> Centralized data management and automated backup; unified user security and access control; highly scalable to thousands of simultaneous client nodes.</span>
        </div>
        <div class="step-card">
          <span class="step-badge">❌</span>
          <span><strong>Disadvantages:</strong> High cost of dedicated server hardware and network operating system licenses; server failure disrupts access for all clients; requires a certified network administrator.</span>
        </div>
      </div>

      <h3>2. Peer-to-Peer Architecture (P2P / Decentralized Model):</h3>
      <p>In a <strong>Peer-to-Peer Network</strong>, every connected workstation possesses equivalent capabilities, rights, and responsibilities. There is no central dedicated server; instead, each computer can function simultaneously as both a <strong>client</strong> (requesting data) and a <strong>server</strong> (supplying files, processing power, or printer access to other peers).</p>

      <div class="step-card-grid">
        <div class="step-card">
          <span class="step-badge">✔️</span>
          <span><strong>Advantages:</strong> Simple and inexpensive to set up; does not require specialized server operating systems; failure of any individual workstation does not affect others.</span>
        </div>
        <div class="step-card">
          <span class="step-badge">❌</span>
          <span><strong>Disadvantages:</strong> Lacks centralized security administration and automated backup; performance drops when multiple peers access resources simultaneously; difficult to manage when node count exceeds 10–15 computers.</span>
        </div>
      </div>

      <h3>Comparison: Client-Server Architecture vs. Peer-to-Peer Architecture:</h3>
      <div class="table-responsive educational-table-wrapper">
        <table class="notes-table educational-structured-table">
          <thead>
            <tr>
              <th>Feature</th>
              <th>Client-Server Network</th>
              <th>Peer-to-Peer (P2P) Network</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Central Controller</strong></td>
              <td>Dedicated central server controls all resources.</td>
              <td>No central server; all nodes share equal status.</td>
            </tr>
            <tr>
              <td><strong>Security Administration</strong></td>
              <td>Centralized at the server level via centralized user accounts.</td>
              <td>Decentralized; each workstation manages its own access.</td>
            </tr>
            <tr>
              <td><strong>Data Backup</strong></td>
              <td>Centralized and scheduled automatically on the server.</td>
              <td>Each user must individually back up their local files.</td>
            </tr>
            <tr>
              <td><strong>Setup Cost</strong></td>
              <td>High (requires dedicated servers and NOS licenses).</td>
              <td>Low (uses standard desktop OS and existing cabling).</td>
            </tr>
            <tr>
              <td><strong>Scalability</strong></td>
              <td>Highly scalable to hundreds or thousands of nodes.</td>
              <td>Suitable only for small workgroups (under 10–15 PCs).</td>
            </tr>
          </tbody>
        </table>
      </div>
    `
  },
  {
    title: "1.10 IP ADDRESSING",
    content: `
      <div class="callout callout-remember">
        <div class="callout-title">📌 DEFINITION OF IP ADDRESS</div>
        <p>An <strong>IP Address (Internet Protocol Address)</strong> is a unique numerical logical identifier assigned to every computing device connected to a computer network that uses the Internet Protocol suite for communication.</p>
        <p>An IP address serves two fundamental functions: <strong>identifying the host</strong> (host identification) and <strong>specifying its location in the network</strong> (logical location addressing).</p>
      </div>

      <h3>Physical Address (MAC) vs. Logical Address (IP):</h3>
      <div class="table-responsive educational-table-wrapper">
        <table class="notes-table educational-structured-table">
          <thead>
            <tr>
              <th>Feature</th>
              <th>MAC Address (Physical Address)</th>
              <th>IP Address (Logical Address)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Layer</strong></td>
              <td>Layer 2 (Data Link Layer)</td>
              <td>Layer 3 (Network Layer)</td>
            </tr>
            <tr>
              <td><strong>Bit Length</strong></td>
              <td>48 bits (6 bytes), represented in hexadecimal (e.g., <code>00:1A:2B:3C:4D:5E</code>)</td>
              <td>32 bits for IPv4; 128 bits for IPv6</td>
            </tr>
            <tr>
              <td><strong>Permanence</strong></td>
              <td>Hardcoded permanently into the NIC ROM by manufacturer.</td>
              <td>Configured logically via software or leased dynamically via DHCP.</td>
            </tr>
            <tr>
              <td><strong>Routability</strong></td>
              <td>Cannot be routed across different logical subnets.</td>
              <td>Universally routable across subnets, routers, and the Internet.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3>1. IPv4 (Internet Protocol Version 4):</h3>
      <p>IPv4 uses a <strong>32-bit</strong> binary address format, giving a theoretical maximum of \( 2^{32} \approx 4.29 \text{ billion} \) addresses. For human readability, IPv4 is represented in <strong>Dotted Decimal Notation</strong>, consisting of 4 decimal octets (each ranging from 0 to 255) separated by dots (e.g., <code>192.168.1.1</code>).</p>

      <h4>Standard IPv4 Address Classes:</h4>
      <div class="table-responsive educational-table-wrapper">
        <table class="notes-table educational-structured-table">
          <thead>
            <tr>
              <th>Class</th>
              <th>First Octet Range</th>
              <th>Default Subnet Mask</th>
              <th>Intended Application</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Class A</strong></td>
              <td>1 &ndash; 126</td>
              <td><code>255.0.0.0</code></td>
              <td>Gigantic networks with millions of hosts (16 million hosts per net).</td>
            </tr>
            <tr>
              <td><strong>Class B</strong></td>
              <td>128 &ndash; 191</td>
              <td><code>255.255.0.0</code></td>
              <td>Medium to large enterprise and university campus networks.</td>
            </tr>
            <tr>
              <td><strong>Class C</strong></td>
              <td>192 &ndash; 223</td>
              <td><code>255.255.255.0</code></td>
              <td>Small local business and school LANs (up to 254 hosts per network).</td>
            </tr>
            <tr>
              <td><strong>Class D</strong></td>
              <td>224 &ndash; 239</td>
              <td>N/A</td>
              <td>Reserved for Multicast group transmissions.</td>
            </tr>
            <tr>
              <td><strong>Class E</strong></td>
              <td>240 &ndash; 255</td>
              <td>N/A</td>
              <td>Reserved for Scientific research and experimental purposes.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="callout callout-doyouknow">
        <div class="callout-title">💡 LOOPBACK ADDRESS (127.0.0.1)</div>
        <p>The IP address block <code>127.0.0.1</code> to <code>127.255.255.255</code> is reserved for <strong>Loopback testing</strong> (localhost). It allows a computer to test its internal TCP/IP network protocol stack without transmitting signals onto an external physical network.</p>
      </div>

      <h3>2. IPv6 (Internet Protocol Version 6):</h3>
      <p>Due to the explosive proliferation of smartphones, laptops, IoT gadgets, and smart appliances worldwide, the 4.3 billion address pool of IPv4 has been virtually exhausted. <strong>IPv6</strong> was introduced by the Internet Engineering Task Force (IETF) to solve address exhaustion permanently.</p>
      <ul>
        <li>Uses a <strong>128-bit</strong> binary address format, providing \( 2^{128} \approx 3.4 \times 10^{38} \) unique addresses (enough for every atom on the Earth&rsquo;s surface!).</li>
        <li>Written in <strong>Hexadecimal Notation</strong> as 8 groups of 4 hexadecimal digits separated by colons (e.g., <code>2001:0db8:85a3:0000:0000:8a2e:0370:7334</code>).</li>
        <li>Incorporates native <strong>IPSec</strong> cryptographic security, automatic configuration without DHCP (SLAAC), and simplified packet headers for faster routing.</li>
      </ul>

      <h3>3. Public IP vs. Private IP:</h3>
      <div class="step-card-grid">
        <div class="step-card">
          <span class="step-badge">🌐</span>
          <span><strong>Public IP Address:</strong> A globally unique address assigned to your modem/router by your Internet Service Provider (ISP). It is directly accessible and routable across the public Internet.</span>
        </div>
        <div class="step-card">
          <span class="step-badge">🔒</span>
          <span><strong>Private IP Address:</strong> Reserved addresses used within local private networks (e.g., <code>192.168.x.x</code>, <code>10.x.x.x</code>, <code>172.16.x.x &ndash; 172.31.x.x</code>). Private IPs are non-routable over the public Internet. A router translates private internal IPs to a public IP using <strong>NAT (Network Address Translation)</strong>.</span>
        </div>
      </div>
    `
  },
  {
    title: "1.11 Concept of Internet, Intranet and Extranet",
    content: `
      <p>Modern networking relies on three distinct boundaries of network access: the <strong>Internet</strong>, an <strong>Intranet</strong>, and an <strong>Extranet</strong>.</p>

      <h3>1. The Internet (Public Global Network):</h3>
      <p>The <strong>Internet</strong> is a colossal, publicly accessible global interconnection of computer networks operating under standard TCP/IP communication protocols. It connects billions of government, university, commercial, and personal devices worldwide.</p>
      <ul>
        <li><strong>Open &amp; Public:</strong> Accessible to anyone possessing a computing device and an active subscription with an Internet Service Provider (ISP).</li>
        <li><strong>Core Services:</strong> World Wide Web (WWW), Electronic Mail (Email), File Transfer Protocol (FTP), Voice over IP (VoIP), Streaming Media, Cloud Services, and Online Banking.</li>
      </ul>

      <h3>2. Intranet (Private Enterprise Network):</h3>
      <p>An <strong>Intranet</strong> is a private, strictly restricted computer network operating within an organization (such as a bank, hospital, corporation, or school) accessible exclusively to internal authorized employees and staff.</p>
      <ul>
        <li>Protected from outside unauthorized access by advanced enterprise <strong>Firewalls</strong> and authentication systems.</li>
        <li>Uses internet protocols (HTTP, HTTPS, FTP) to deliver internal web portals, corporate policies, employee leave applications, training manuals, and internal databases safely.</li>
      </ul>

      <h3>3. Extranet (Controlled Collaborative Network):</h3>
      <p>An <strong>Extranet</strong> is an extended private network that allows specific, verified external entities &mdash; such as trusted business partners, authorized suppliers, vendors, and registered corporate clients &mdash; secure access to designated portions of an organization&rsquo;s internal intranet.</p>
      <ul>
        <li>Accessible via secure encrypted tunnels using <strong>VPNs (Virtual Private Networks)</strong>, multi-factor authentication, and digital certificates.</li>
        <li>Widely used for supply chain coordination, joint project tracking, and corporate billing portals.</li>
      </ul>

      <h3>Comprehensive Comparison: Internet vs. Intranet vs. Extranet:</h3>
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
              <td><strong>Accessibility</strong></td>
              <td>Public to anyone worldwide.</td>
              <td>Strictly private; accessible only to internal organization staff.</td>
              <td>Controlled private; accessible to staff plus authorized external partners.</td>
            </tr>
            <tr>
              <td><strong>User Base</strong></td>
              <td>General public, anonymous users.</td>
              <td>Employees and staff members of a specific company.</td>
              <td>Employees, trusted vendors, suppliers, and clients.</td>
            </tr>
            <tr>
              <td><strong>Security Level</strong></td>
              <td>Public (requires personal security measures).</td>
              <td>Highest security; protected behind corporate firewalls.</td>
              <td>Very high; protected by firewalls, VPNs, and authentication tokens.</td>
            </tr>
            <tr>
              <td><strong>Ownership</strong></td>
              <td>Not owned by any single entity.</td>
              <td>Owned and managed by a single private organization.</td>
              <td>Governed by the host company and contractual business partners.</td>
            </tr>
            <tr>
              <td><strong>Purpose</strong></td>
              <td>Global information sharing, commerce, and communication.</td>
              <td>Secure internal collaboration, document sharing, and corporate data.</td>
              <td>Inter-organizational collaboration, logistics, and supply chain tracking.</td>
            </tr>
          </tbody>
        </table>
      </div>
    `
  },
  {
    title: "Textbook Exercise Solutions &amp; Review Questions &mdash; Chapter 1",
    content: `
      <div class="callout callout-tryit">
        <div class="callout-title">📝 CHAPTER 1 REVIEW &amp; EXAMINATION PREPARATION</div>
        <p>Comprehensive solutions to model textbook questions, multiple-choice questions, technical full forms, differences, and descriptive analytical questions aligned with the Class 10 Computer Science Curriculum.</p>
      </div>

      <h3>A. Multiple Choice Questions (MCQs):</h3>
      <div class="step-card-grid">
        <div class="step-card">
          <span class="step-badge">1</span>
          <span><strong>Which of the following is an example of Simplex transmission mode?</strong><br>
          a) Walkie-talkie &nbsp;&nbsp; b) Telephone conversation &nbsp;&nbsp; c) Television broadcasting &nbsp;&nbsp; d) Video conferencing<br>
          <strong style="color: var(--primary);">Answer: c) Television broadcasting</strong> <em>(Reason: Signals flow strictly one-way from the TV broadcast station to receiving television sets).</em></span>
        </div>
        <div class="step-card">
          <span class="step-badge">2</span>
          <span><strong>Which guided transmission medium transmits data in the form of light pulses?</strong><br>
          a) Coaxial Cable &nbsp;&nbsp; b) Unshielded Twisted Pair &nbsp;&nbsp; c) Fiber Optic Cable &nbsp;&nbsp; d) Shielded Twisted Pair<br>
          <strong style="color: var(--primary);">Answer: c) Fiber Optic Cable</strong> <em>(Reason: Fiber optics utilize the optical principle of Total Internal Reflection to transmit light pulses through glass cores).</em></span>
        </div>
        <div class="step-card">
          <span class="step-badge">3</span>
          <span><strong>Which connector is universally used with 8-conductor twisted-pair Ethernet cables?</strong><br>
          a) RJ-11 &nbsp;&nbsp; b) RJ-45 &nbsp;&nbsp; c) BNC &nbsp;&nbsp; d) ST Connector<br>
          <strong style="color: var(--primary);">Answer: b) RJ-45</strong> <em>(Reason: RJ-45 is the standard 8P8C modular connector for Ethernet network cabling).</em></span>
        </div>
        <div class="step-card">
          <span class="step-badge">4</span>
          <span><strong>Which intelligent networking device uses a MAC address table to forward frames strictly to target recipient ports?</strong><br>
          a) Hub &nbsp;&nbsp; b) Repeater &nbsp;&nbsp; c) Switch &nbsp;&nbsp; d) Terminator<br>
          <strong style="color: var(--primary);">Answer: c) Switch</strong> <em>(Reason: A Layer 2 switch maintains a CAM table of MAC addresses to avoid broadcasting frames across all ports).</em></span>
        </div>
        <div class="step-card">
          <span class="step-badge">5</span>
          <span><strong>What is the bit length of an IPv4 address?</strong><br>
          a) 16 bits &nbsp;&nbsp; b) 32 bits &nbsp;&nbsp; c) 64 bits &nbsp;&nbsp; d) 128 bits<br>
          <strong style="color: var(--primary);">Answer: b) 32 bits</strong> <em>(Reason: IPv4 consists of 32 bits grouped into 4 decimal octets, while IPv6 consists of 128 bits).</em></span>
        </div>
        <div class="step-card">
          <span class="step-badge">6</span>
          <span><strong>In which network topology does the failure of a single central device shut down the entire network?</strong><br>
          a) Bus Topology &nbsp;&nbsp; b) Ring Topology &nbsp;&nbsp; c) Star Topology &nbsp;&nbsp; d) Mesh Topology<br>
          <strong style="color: var(--primary);">Answer: c) Star Topology</strong> <em>(Reason: In star topology, all nodes rely on the central switch or hub; if it fails, all communication collapses).</em></span>
        </div>
      </div>

      <h3>B. Fill in the Blanks:</h3>
      <ol style="line-height: 2;">
        <li>The transmission of information over distant geographical spans using electronic or optical systems is termed <strong>Telecommunication</strong>.</li>
        <li>The process of converting digital computer signals into analog signals for transmission is called <strong>Modulation</strong>.</li>
        <li>The 8-conductor modular plug used to terminate twisted-pair Ethernet cabling is <strong>RJ-45</strong>.</li>
        <li>Light signals travel through a fiber optic core based on the physical principle of <strong>Total Internal Reflection</strong>.</li>
        <li>A device that regenerates weakened electrical signals to extend transmission distance is a <strong>Repeater</strong>.</li>
        <li>An IPv6 address consists of <strong>128</strong> bits written in hexadecimal notation.</li>
        <li>A private network restricted exclusively to authorized employees of an organization is an <strong>Intranet</strong>.</li>
      </ol>

      <h3>C. Essential Full Forms:</h3>
      <div class="step-card-grid">
        <div class="step-card"><span class="step-badge">NIC</span><span><strong>Network Interface Card</strong></span></div>
        <div class="step-card"><span class="step-badge">UTP</span><span><strong>Unshielded Twisted Pair</strong></span></div>
        <div class="step-card"><span class="step-badge">STP</span><span><strong>Shielded Twisted Pair</strong></span></div>
        <div class="step-card"><span class="step-badge">RJ-45</span><span><strong>Registered Jack 45</strong></span></div>
        <div class="step-card"><span class="step-badge">MODEM</span><span><strong>Modulator - Demodulator</strong></span></div>
        <div class="step-card"><span class="step-badge">RFID</span><span><strong>Radio Frequency Identification</strong></span></div>
        <div class="step-card"><span class="step-badge">MAC</span><span><strong>Media Access Control</strong></span></div>
        <div class="step-card"><span class="step-badge">IP</span><span><strong>Internet Protocol</strong></span></div>
        <div class="step-card"><span class="step-badge">IPv4</span><span><strong>Internet Protocol version 4</strong></span></div>
        <div class="step-card"><span class="step-badge">IPv6</span><span><strong>Internet Protocol version 6</strong></span></div>
        <div class="step-card"><span class="step-badge">DHCP</span><span><strong>Dynamic Host Configuration Protocol</strong></span></div>
        <div class="step-card"><span class="step-badge">NAT</span><span><strong>Network Address Translation</strong></span></div>
        <div class="step-card"><span class="step-badge">PAN</span><span><strong>Personal Area Network</strong></span></div>
        <div class="step-card"><span class="step-badge">LAN</span><span><strong>Local Area Network</strong></span></div>
        <div class="step-card"><span class="step-badge">MAN</span><span><strong>Metropolitan Area Network</strong></span></div>
        <div class="step-card"><span class="step-badge">WAN</span><span><strong>Wide Area Network</strong></span></div>
        <div class="step-card"><span class="step-badge">VPN</span><span><strong>Virtual Private Network</strong></span></div>
        <div class="step-card"><span class="step-badge">ISP</span><span><strong>Internet Service Provider</strong></span></div>
      </div>

      <h3>D. Important Differences:</h3>

      <h4>1. Hub vs. Switch</h4>
      <div class="table-responsive educational-table-wrapper">
        <table class="notes-table educational-structured-table">
          <thead>
            <tr>
              <th>Feature</th>
              <th>Network Hub</th>
              <th>Network Switch</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>OSI Layer</strong></td>
              <td>Layer 1 (Physical Layer)</td>
              <td>Layer 2 (Data Link Layer)</td>
            </tr>
            <tr>
              <td><strong>Traffic Transmission</strong></td>
              <td>Broadcasts incoming packets to all connected ports.</td>
              <td>Forwards frames strictly to the intended recipient's port.</td>
            </tr>
            <tr>
              <td><strong>Intelligence &amp; Table</strong></td>
              <td>Unintelligent (does not read MAC addresses).</td>
              <td>Intelligent (maintains an internal MAC address table).</td>
            </tr>
            <tr>
              <td><strong>Collision Domain</strong></td>
              <td>All ports share a single collision domain.</td>
              <td>Each individual port forms its own collision domain.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h4>2. Star Topology vs. Bus Topology</h4>
      <div class="table-responsive educational-table-wrapper">
        <table class="notes-table educational-structured-table">
          <thead>
            <tr>
              <th>Feature</th>
              <th>Star Topology</th>
              <th>Bus Topology</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Cable Architecture</strong></td>
              <td>Each node connects to a central switch/hub.</td>
              <td>All nodes connect along a single linear backbone cable.</td>
            </tr>
            <tr>
              <td><strong>Impact of Single Cable Break</strong></td>
              <td>Only that individual computer goes offline.</td>
              <td>The entire network stops functioning.</td>
            </tr>
            <tr>
              <td><strong>Cabling Expense</strong></td>
              <td>Requires more cable length; higher cost.</td>
              <td>Requires minimal cable length; highly economical.</td>
            </tr>
            <tr>
              <td><strong>Troubleshooting</strong></td>
              <td>Very easy to isolate faulty nodes or cables.</td>
              <td>Difficult to pinpoint the exact location of a fault.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h4>3. IPv4 vs. IPv6</h4>
      <div class="table-responsive educational-table-wrapper">
        <table class="notes-table educational-structured-table">
          <thead>
            <tr>
              <th>Parameter</th>
              <th>IPv4</th>
              <th>IPv6</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Address Size</strong></td>
              <td>32 bits (4 bytes)</td>
              <td>128 bits (16 bytes)</td>
            </tr>
            <tr>
              <td><strong>Total Address Space</strong></td>
              <td>\( 2^{32} \approx 4.29 \times 10^9 \) addresses</td>
              <td>\( 2^{128} \approx 3.4 \times 10^{38} \) addresses</td>
            </tr>
            <tr>
              <td><strong>Representation Format</strong></td>
              <td>Dotted decimal (e.g., <code>192.168.1.1</code>)</td>
              <td>Hexadecimal colon notation (e.g., <code>2001:db8::1</code>)</td>
            </tr>
            <tr>
              <td><strong>Security (IPSec)</strong></td>
              <td>Optional; retrofitted add-on.</td>
              <td>Mandatory; integrated natively into protocol specification.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3>E. Short Answer Questions:</h3>
      <div class="step-card-grid">
        <div class="step-card">
          <span class="step-badge">Q1</span>
          <span><strong>What are the fundamental components of a data communication system?</strong><br>
          <em>Answer:</em> The five fundamental components are:
          (1) <strong>Sender/Transmitter:</strong> Device creating and sending data;
          (2) <strong>Receiver/Sink:</strong> Device receiving the data;
          (3) <strong>Transmission Medium:</strong> Physical or wireless communication channel;
          (4) <strong>Message:</strong> The actual data, text, or multimedia being communicated; and
          (5) <strong>Protocol:</strong> The standard rule set governing transmission and synchronization.</span>
        </div>
        <div class="step-card">
          <span class="step-badge">Q2</span>
          <span><strong>Why is fiber optic cable superior to copper twisted-pair cable for backbone networks?</strong><br>
          <em>Answer:</em> Fiber optic cable offers immensely higher bandwidth (tens of Gbps/Tbps), suffers far lower signal attenuation allowing multi-kilometer runs without repeaters, is completely immune to electrical noise and electromagnetic interference (EMI), and provides greater physical security against eavesdropping.</span>
        </div>
        <div class="step-card">
          <span class="step-badge">Q3</span>
          <span><strong>What is the purpose of a terminator in a bus topology?</strong><br>
          <em>Answer:</em> A terminator is a specialized resistor placed at both physical ends of a linear bus backbone cable. It absorbs incoming electrical signals when they reach the cable end, preventing the signals from reflecting back (&ldquo;signal bounce&rdquo;), which would cause collisions and corrupt ongoing transmissions.</span>
        </div>
        <div class="step-card">
          <span class="step-badge">Q4</span>
          <span><strong>Differentiate between Intranet and Extranet with real-world examples.</strong><br>
          <em>Answer:</em> An <strong>Intranet</strong> is a private network accessible exclusively to internal staff members of an organization (e.g., Nepal Telecom's internal staff payroll and attendance portal). An <strong>Extranet</strong> is an extended private network that allows authorized external entities such as suppliers, vendors, or business partners secure, credentialed access to specific internal portals (e.g., an automobile manufacturer granting certified parts suppliers real-time access to parts inventory databases).</span>
        </div>
      </div>
    `
  }
];

const newClass10Chapters = [
  {
    id: "class10-cs-ch1",
    chapterNumber: 1,
    title: "Computer Network and Communication",
    subject: "Computer Science",
    className: "Class 10",
    updated: "2026-11-28",
    author: "Computer Science for Grade 10 &mdash; Chapter 1: Computer Network and Communication",
    summary: "Comprehensive guide to telecommunication, computer networks, transmission modes and terms, guided and unguided communication media with verified images, network connectors, hardware networking devices, network topologies, network types (PAN, LAN, MAN, WAN), network architectures, IP addressing (IPv4/IPv6), Internet/Intranet/Extranet, and solved textbook exercises.",
    topics: ch1Topics
  },
  {
    id: "class10-cs-ch2",
    chapterNumber: 2,
    title: "Database and Management",
    subject: "Computer Science",
    className: "Class 10",
    updated: "2026-11-28",
    summary: "Data and information, Database and DBMS, MySQL introduction and Windows installation, tables, queries and reports in MySQL, data types, database keys, command-line operations, and Structured Query Language (SQL).",
    topics: [
      {
        title: "2.0 Database and Management Overview",
        content: "<p>Notes for Class 10 Chapter 2 (Database and Management) will be added soon. [Add your notes here]</p>"
      }
    ]
  },
  {
    id: "class10-cs-ch3",
    chapterNumber: 3,
    title: "Multimedia",
    subject: "Computer Science",
    className: "Class 10",
    updated: "2026-11-28",
    summary: "Multimedia technology and components, computer graphics, audio waveforms and formats, frame rates, video resolution and formats, 2D/3D animation, graphics tools in PIXLR X, audio editor software, and video editing tools.",
    topics: [
      {
        title: "3.0 Multimedia Overview",
        content: "<p>Notes for Class 10 Chapter 3 (Multimedia) will be added soon. [Add your notes here]</p>"
      }
    ]
  },
  {
    id: "class10-cs-ch4",
    chapterNumber: 4,
    title: "Programming in PYTHON",
    subject: "Computer Science",
    className: "Class 10",
    updated: "2026-11-28",
    summary: "Revision of Python basics, user-defined functions, Python libraries and packages, Turtle graphics, error handling in Python, file handling, and data visualization in Python.",
    topics: [
      {
        title: "4.0 Programming in Python Overview",
        content: "<p>Notes for Class 10 Chapter 4 (Programming in PYTHON) will be added soon. [Add your notes here]</p>"
      }
    ]
  },
  {
    id: "class10-cs-ch5",
    chapterNumber: 5,
    title: "AI and Contemporary Technology",
    subject: "Computer Science",
    className: "Class 10",
    updated: "2026-11-28",
    summary: "Concepts of Artificial Intelligence and Machine Learning, learning techniques, AI in robotics, Generative AI, integrated AI tools, AI ethics, Internet of Things (IoT), Virtual & Extended Reality (XR), Cloud Computing, and E-Commerce, E-Governance & E-Education.",
    topics: [
      {
        title: "5.0 AI and Contemporary Technology Overview",
        content: "<p>Notes for Class 10 Chapter 5 (AI and Contemporary Technology) will be added soon. [Add your notes here]</p>"
      }
    ]
  }
];

// Read existing notes-data.js
const notesDataPath = path.join(__dirname, '..', 'js', 'notes-data.js');
let fileContent = fs.readFileSync(notesDataPath, 'utf8');

// Parse using vm
const vm = require('vm');
const ctx = {};
vm.runInNewContext(fileContent + '; result = notesData;', ctx);
const allNotes = ctx.result;

// Replace Class 10
allNotes.class10 = {
  computerScience: newClass10Chapters
};

// Serialize back into notes-data.js
const outputCode = '// Computer Science Notes Data for Classes 6, 7, 8, 9, and 10\nconst notesData = ' + JSON.stringify(allNotes, null, 2) + ';\n';
fs.writeFileSync(notesDataPath, outputCode, 'utf8');
console.log('Successfully updated studywithankit/js/notes-data.js with new Class 10 TOC and Chapter 1 notes!');

// Also sync with build-data.js and restored-build-data.js if desired
const buildDataPath = path.join(__dirname, 'build-data.js');
if (fs.existsSync(buildDataPath)) {
  fs.writeFileSync(buildDataPath, outputCode, 'utf8');
  console.log('Successfully synchronized scratch/build-data.js!');
}

const restoredPath = path.join(__dirname, 'restored-build-data.js');
if (fs.existsSync(restoredPath)) {
  fs.writeFileSync(restoredPath, outputCode, 'utf8');
  console.log('Successfully synchronized scratch/restored-build-data.js!');
}
