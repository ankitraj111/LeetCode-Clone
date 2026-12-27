/* ==================== SUBJECT-WISE FAANG & APPLE INTERVIEW PREP: CS & SYSTEM DESIGN ==================== */
(function () {
  'use strict';

  const makeTests = (prefix, companies, testSpecs) =>
    testSpecs.map((spec, ti) => ({
      id: `${prefix}-t${ti + 1}`,
      title: `Test ${ti + 1}: ${spec.title}`,
      difficulty: spec.difficulty || (ti < 2 ? 'Easy-Medium' : ti < 4 ? 'Medium' : 'Hard'),
      companies: spec.companies || companies,
      questions: spec.questions.map((q, qi) => ({
        id: `${prefix}-t${ti + 1}-q${qi + 1}`,
        q: q[0],
        options: q[1],
        ans: q[2],
        exp: q[3],
        company: q[4] || companies[qi % companies.length]
      }))
    }));

  window.SUBJECT_CS_CHAPTERS = [
    /* ==================== 1. COMPUTER NETWORKS (CN) ==================== */
    {
      id: 'cn',
      category: 'Core CS',
      name: 'Computer Networks (CN)',
      short: 'CN',
      color: '#4da6ff',
      companies: ['Apple', 'Google', 'Amazon', 'Meta', 'Microsoft'],
      summary: 'OSI/TCP-IP, TCP vs UDP, 3-way handshake, congestion control, HTTP/1.1 vs 2 vs 3, TLS 1.3, DNS, ARP & Routing.',
      notes: `
        <h3>1. OSI Model vs TCP/IP Stack</h3>
        <ul>
          <li><strong>L7 Application:</strong> HTTP/HTTPS, DNS, SMTP, FTP, SSH, WebSocket, gRPC.</li>
          <li><strong>L6 Presentation:</strong> Encryption (TLS/SSL), Compression, Serialization (JSON/Protobuf).</li>
          <li><strong>L5 Session:</strong> Session management, authentication tokens, RPC dialogs.</li>
          <li><strong>L4 Transport:</strong> TCP (reliable, ordered, byte stream) &amp; UDP (unreliable, low-latency, datagram).</li>
          <li><strong>L3 Network:</strong> IP (IPv4/IPv6), ICMP, routing (OSPF, BGP), NAT.</li>
          <li><strong>L2 Data Link:</strong> MAC addresses, Ethernet frames, ARP, switches, VLANs, CRC.</li>
          <li><strong>L1 Physical:</strong> Cables, fiber optics, Wi-Fi radio waves, bits.</li>
        </ul>
        <h3>2. TCP Connection Lifecycle &amp; Reliability</h3>
        <ul>
          <li><strong>3-Way Handshake:</strong> <code>SYN</code> → <code>SYN-ACK</code> → <code>ACK</code> (1 RTT before data in TCP; TLS 1.3 adds 1 RTT, 0-RTT on resumption).</li>
          <li><strong>4-Way Teardown:</strong> <code>FIN</code> → <code>ACK</code> → <code>FIN</code> → <code>ACK</code>. Client stays in <code>TIME_WAIT</code> for <code>2 × MSL</code> to handle delayed duplicate packets.</li>
          <li><strong>Flow Control:</strong> Receiver's advertised <code>rwnd</code> (sliding window) prevents sender from overwhelming receiver buffer.</li>
          <li><strong>Congestion Control:</strong> Slow Start (exponential growth until <code>ssthresh</code>), Congestion Avoidance (AIMD: +1 MSS/RTT), Fast Retransmit (3 duplicate ACKs), Fast Recovery.</li>
        </ul>
        <h3>3. HTTP Evolution &amp; TLS</h3>
        <ul>
          <li><strong>HTTP/1.1:</strong> Persistent connections (keep-alive), pipelining suffers from application-layer Head-of-Line (HoL) blocking.</li>
          <li><strong>HTTP/2:</strong> Binary framing, multiplexed streams over one TCP connection, HPACK header compression. Still suffers from TCP-level HoL blocking on packet loss.</li>
          <li><strong>HTTP/3 (QUIC):</strong> Runs over UDP with built-in TLS 1.3, independent multiplexed streams (eliminates TCP HoL blocking), connection migration (seamless Wi-Fi → 5G switch — heavily asked at <strong>Apple</strong>!).</li>
        </ul>
        <h3>4. DNS, ARP, DHCP &amp; NAT</h3>
        <ul>
          <li><strong>DNS Resolution:</strong> Browser cache → OS cache → Recursive Resolver → Root NS → TLD NS (<code>.com</code>) → Authoritative NS. Uses UDP port 53 (TCP for zone transfers / responses &gt;512 bytes or DNSSEC).</li>
          <li><strong>ARP:</strong> Maps IPv4 address → MAC address inside a LAN broadcast domain.</li>
          <li><strong>NAT:</strong> Rewrites private IP/port (RFC 1918: <code>10.x</code>, <code>172.16-31.x</code>, <code>192.168.x</code>) to public IP/port.</li>
        </ul>
        <div class="st-note-tip"><strong>Key Ports to Memorize:</strong> SSH <code>22</code>, DNS <code>53</code>, DHCP <code>67/68</code>, HTTP <code>80</code>, HTTPS <code>443</code>, MySQL <code>3306</code>, Redis <code>6379</code>, Postgres <code>5432</code>.</div>
      `,
      faqs: [
        { q: 'What happens step-by-step when you type https://www.apple.com in a browser?', a: '1) DNS lookup resolves domain to IP (browser → OS → recursive resolver → root → TLD → authoritative). 2) TCP 3-way handshake (SYN, SYN-ACK, ACK) to port 443. 3) TLS 1.3 handshake verifies server certificate and negotiates symmetric session keys. 4) Browser sends encrypted HTTP GET request. 5) Server returns HTML; browser parses DOM/CSSOM, fetches subresources, executes JS, and paints the page.', companies: ['Apple', 'Google', 'Amazon', 'Meta'], diff: 'Medium' },
        { q: 'Why does HTTP/3 use QUIC over UDP instead of TCP?', a: 'TCP guarantees strict in-order byte delivery across the whole connection, so a single lost packet stalls every multiplexed HTTP/2 stream (Head-of-Line blocking). QUIC over UDP provides independent per-stream ordering, integrates TLS 1.3 for 1-RTT / 0-RTT handshakes, and uses Connection IDs so mobile devices seamlessly survive Wi-Fi to cellular handoffs.', companies: ['Apple', 'Google', 'Meta'], diff: 'Hard' },
        { q: 'Explain TCP TIME_WAIT and why it lasts 2 × MSL.', a: 'After sending the final ACK of a 4-way close, the active closer enters TIME_WAIT for 2 × Maximum Segment Lifetime so that: (1) if the final ACK is lost, it can retransmit it when the peer resends FIN, and (2) stale duplicate packets from the old connection expire before a new socket reuses the same 4-tuple.', companies: ['Apple', 'Amazon', 'Microsoft'], diff: 'Medium' },
        { q: 'Compare TCP Flow Control vs Congestion Control.', a: 'Flow control protects the receiver from being overwhelmed using the receiver-advertised window (rwnd). Congestion control protects the network routers/links from overload using cwnd (Slow Start, AIMD, Fast Retransmit/Recovery). Effective send window = min(rwnd, cwnd).', companies: ['Google', 'Amazon', 'Meta'], diff: 'Medium' },
        { q: 'How does TLS 1.3 handshake achieve encryption and authentication?', a: 'TLS 1.3 uses asymmetric crypto (ECDHE key exchange + server X.509 certificate signature verified against trusted CAs) to establish forward-secret shared symmetric keys (e.g., AES-256-GCM or ChaCha20-Poly1305) in 1 RTT, then encrypts all application data symmetrically for speed.', companies: ['Apple', 'Google', 'Microsoft'], diff: 'Hard' },
        { q: 'What is the difference between a Switch, a Hub, and a Router?', a: 'Hub (L1) broadcasts every bit to all ports. Switch (L2) learns MAC addresses in a CAM table and forwards frames only to the target port within a LAN. Router (L3) forwards IP packets across different networks using routing tables and longest-prefix matching.', companies: ['Apple', 'Amazon', 'Microsoft'], diff: 'Easy' },
        { q: 'Why does DNS mostly use UDP but sometimes fall back to TCP?', a: 'UDP avoids 3-way handshake latency, making single-packet queries fast. TCP is used when responses exceed standard UDP payload size (historically 512 bytes, EDNS handles larger), for zone transfers (AXFR) between primary/secondary DNS servers, and DNS-over-TLS/HTTPS.', companies: ['Google', 'Meta', 'Amazon'], diff: 'Medium' },
        { q: 'Explain WebSockets vs Long Polling vs Server-Sent Events (SSE).', a: 'Long Polling holds an HTTP request open until data arrives, then reconnects. SSE provides unidirectional server→client streaming over standard HTTP. WebSockets upgrade an HTTP connection (101 Switching Protocols) into a persistent full-duplex TCP channel ideal for chat, gaming, or collaborative editing.', companies: ['Meta', 'Google', 'Netflix', 'Apple'], diff: 'Medium' },
        { q: 'How does NAT work and what is port forwarding?', a: 'NAT maps internal (PrivateIP, PrivatePort) pairs to (PublicIP, EphemeralPort) in a translation table so multiple LAN devices share one public IPv4 address. Port forwarding creates a static rule routing unsolicited external traffic on a specific public port to an internal host.', companies: ['Apple', 'Amazon', 'Google'], diff: 'Easy' },
        { q: 'What is ARP Spoofing and how do networks mitigate it?', a: 'An attacker sends forged ARP replies linking their MAC address to the gateway IP, enabling Man-in-the-Middle interception on the LAN. Mitigations include Dynamic ARP Inspection (DAI) on managed switches, static ARP entries, and encrypting traffic with TLS/VPN.', companies: ['Apple', 'Microsoft'], diff: 'Hard' }
      ],
      tests: makeTests('cn', ['Apple', 'Google', 'Amazon', 'Meta', 'Microsoft'], [
        {
          title: 'OSI Model & Core Protocols',
          questions: [
            ['At which OSI layer does ARP (Address Resolution Protocol) operate?', ['Physical (L1)', 'Data Link (L2) / L2-L3 boundary', 'Transport (L4)', 'Application (L7)'], 1, 'ARP maps L3 IPv4 addresses to L2 MAC addresses within a local broadcast domain.', 'Apple'],
            ['Which protocol resolves a domain name like apple.com into an IP address?', ['DHCP', 'ICMP', 'DNS', 'SMTP'], 2, 'DNS (Domain Name System) translates human-readable hostnames to IP addresses.', 'Google'],
            ['Which layer is responsible for end-to-end reliable delivery and port addressing?', ['Network (L3)', 'Transport (L4)', 'Data Link (L2)', 'Session (L5)'], 1, 'TCP at the Transport layer (L4) provides port multiplexing, ordering, and reliability.', 'Amazon'],
            ['Which device forwards packets between different IP subnets using longest-prefix matching?', ['Repeater', 'Hub', 'Layer 2 Switch', 'Router'], 3, 'Routers operate at Layer 3 and consult IP routing tables using longest-prefix match.', 'Meta'],
            ['Which default port is used by HTTPS traffic?', ['22', '53', '80', '443'], 3, 'HTTPS runs HTTP over TLS on TCP port 443 (and QUIC on UDP 443 for HTTP/3).', 'Microsoft']
          ]
        },
        {
          title: 'TCP Handshake, Flow & Reliability',
          questions: [
            ['What is the exact sequence of flags in a TCP 3-way handshake?', ['SYN → ACK → SYN', 'SYN → SYN-ACK → ACK', 'ACK → SYN → FIN', 'FIN → FIN-ACK → ACK'], 1, 'Client sends SYN, server responds SYN-ACK, client completes with ACK.', 'Apple'],
            ['Why does the active closer wait in TIME_WAIT for 2 × MSL after sending the final ACK?', ['To flush CPU cache', 'To catch retransmitted FINs and let stale packets expire', 'To refresh DNS cache', 'To negotiate TLS keys'], 1, '2 × MSL ensures delayed duplicate packets vanish and allows resending the final ACK if lost.', 'Google'],
            ['TCP effective sending window is determined by:', ['max(cwnd, rwnd)', 'min(cwnd, rwnd)', 'cwnd + rwnd', 'rwnd - cwnd'], 1, 'The sender cannot exceed either the receiver buffer (rwnd) or network capacity (cwnd).', 'Amazon'],
            ['Which event triggers TCP Fast Retransmit?', ['Receiving 1 ACK', 'Receiving 3 duplicate ACKs', 'Closing the browser tab', 'DNS TTL expiration'], 1, 'Three duplicate ACKs signal a likely missing segment without waiting for the full RTO timeout.', 'Meta'],
            ['During TCP Slow Start, how does cwnd grow per RTT?', ['Linearly (+1 MSS)', 'Exponentially (doubles every RTT)', 'Decreases by half', 'Stays constant'], 1, 'Slow Start doubles cwnd each RTT until it reaches ssthresh, then switches to linear AIMD.', 'Apple']
          ]
        },
        {
          title: 'HTTP/1.1, HTTP/2, HTTP/3 & WebSockets',
          questions: [
            ['Which protocol does HTTP/3 (QUIC) run directly on top of?', ['SCTP', 'UDP', 'Raw Ethernet', 'ICMP'], 1, 'QUIC runs over UDP with integrated TLS 1.3 and independent multiplexed streams.', 'Apple'],
            ['What problem persists in HTTP/2 when a single TCP packet is lost?', ['No TLS support', 'TCP-level Head-of-Line blocking', 'No header compression', 'No persistent connections'], 1, 'Because HTTP/2 shares one ordered TCP stream, packet loss stalls all multiplexed streams.', 'Google'],
            ['Which HTTP status code indicates a WebSocket connection upgrade succeeded?', ['100 Continue', '101 Switching Protocols', '204 No Content', '304 Not Modified'], 1, '101 Switching Protocols upgrades HTTP/1.1 to a full-duplex WebSocket connection.', 'Meta'],
            ['Which HTTP header enables conditional caching with ETags?', ['If-None-Match', 'Set-Cookie', 'Host', 'User-Agent'], 0, 'If-None-Match sends the cached ETag; the server responds 304 Not Modified if unchanged.', 'Amazon'],
            ['Which HTTP method is guaranteed to be safe AND idempotent?', ['POST', 'PATCH', 'GET', 'CONNECT'], 2, 'GET is both safe (no server side effects) and idempotent.', 'Microsoft']
          ]
        },
        {
          title: 'DNS, TLS Security & NAT',
          questions: [
            ['In TLS 1.3, why is asymmetric encryption used during the handshake and symmetric encryption afterward?', ['Symmetric cannot be decrypted', 'Asymmetric securely exchanges keys; symmetric is much faster for bulk data', 'Certificates only work with UDP', 'TLS 1.3 does not use encryption'], 1, 'ECDHE + certs establish shared keys securely; AES-GCM/ChaCha20 encrypts bulk payload rapidly.', 'Apple'],
            ['What does Perfect Forward Secrecy (PFS) guarantee?', ['Zero latency', 'Compromising the server private key later cannot decrypt past recorded sessions', 'DNS cannot be cached', 'Packets never drop'], 1, 'Ephemeral Diffie-Hellman (ECDHE) creates unique per-session keys discarded after the session.', 'Apple'],
            ['What type of DNS record maps a hostname directly to an IPv4 address?', ['MX', 'CNAME', 'A', 'TXT'], 2, 'A maps to IPv4, AAAA maps to IPv6, CNAME aliases another domain, MX specifies mail servers.', 'Google'],
            ['Which IPv4 address range is reserved for private LANs (RFC 1918)?', ['8.8.8.0/24', '192.168.0.0/16', '172.0.0.0/8', '1.1.1.0/24'], 1, 'Private ranges: 10.0.0.0/8, 172.16.0.0/12, and 192.168.0.0/16.', 'Amazon'],
            ['Which DNS fallback transport is used for zone transfers and large DNSSEC responses?', ['ICMP', 'TCP', 'ARP', 'DHCP'], 1, 'DNS switches to TCP when payloads exceed UDP limits or for reliable zone transfers (AXFR).', 'Meta']
          ]
        },
        {
          title: 'Routing, Congestion & Real-World Scenarios',
          questions: [
            ['Which routing protocol is used between different Autonomous Systems on the Internet?', ['RIP', 'OSPF', 'BGP', 'ARP'], 2, 'BGP (Border Gateway Protocol) is the path-vector protocol powering inter-AS Internet routing.', 'Google'],
            ['A mobile user walks from Wi-Fi onto 5G. Which QUIC feature keeps the HTTP/3 connection alive?', ['MAC spoofing', 'Connection ID independent of IP/port 4-tuple', 'ICMP redirect', 'ARP caching'], 1, 'QUIC identifies sessions by Connection ID rather than IP:port, enabling seamless migration.', 'Apple'],
            ['What is the purpose of the IP TTL (Time To Live) field?', ['Encrypt payload', 'Prevent packets from looping forever', 'Set TCP window size', 'Compress headers'], 1, 'Each router decrements TTL by 1; when it reaches 0, the packet is dropped and ICMP Time Exceeded is sent.', 'Amazon'],
            ['What does a subnet mask of /24 (255.255.255.0) allow for usable IPv4 hosts?', ['256', '254', '255', '128'], 1, '2^8 - 2 = 254 usable hosts (subtracting network address and broadcast address).', 'Microsoft'],
            ['Which ICMP message type is leveraged by traceroute to discover hops along a path?', ['Echo Request only', 'Time Exceeded (TTL expired)', 'Redirect only', 'Source Quench'], 1, 'traceroute increments TTL from 1 upward; routers reply with ICMP Time Exceeded revealing each hop.', 'Meta']
          ]
        }
      ])
    },

    /* ==================== 2. OPERATING SYSTEMS (OS) ==================== */
    {
      id: 'os',
      category: 'Core CS',
      name: 'Operating Systems (OS)',
      short: 'OS',
      color: '#2cbb5d',
      companies: ['Apple', 'Google', 'Amazon', 'Meta', 'Microsoft'],
      summary: 'Processes vs threads, scheduling, deadlocks, mutex/semaphore, virtual memory, paging, TLB, copy-on-write & file systems.',
      notes: `
        <h3>1. Processes vs Threads</h3>
        <ul>
          <li><strong>Process:</strong> Isolated address space (Code, Data, Heap, Open Files), PCB, expensive context switch (flushes TLB on separate page tables).</li>
          <li><strong>Thread:</strong> Lightweight execution unit inside a process; shares Code, Data, Heap, Files; has its own <strong>Stack, Registers, and Program Counter</strong>.</li>
        </ul>
        <h3>2. Synchronization &amp; Deadlocks</h3>
        <ul>
          <li><strong>Mutex vs Semaphore:</strong> Mutex is a binary lock with <em>ownership</em> (only locking thread unlocks). Semaphore is a signaling counter (counting/binary) without strict ownership.</li>
          <li><strong>4 Coffman Conditions for Deadlock:</strong> Mutual Exclusion, Hold and Wait, No Preemption, Circular Wait. Break any one to prevent deadlock.</li>
          <li><strong>Banker's Algorithm:</strong> Deadlock <em>avoidance</em> checking whether resource allocation keeps the system in a safe state.</li>
        </ul>
        <h3>3. Virtual Memory, Paging &amp; TLB</h3>
        <ul>
          <li><strong>Address Translation:</strong> CPU generates Virtual Address → MMU checks <strong>TLB</strong> (fast associative cache) → on TLB miss, walks Page Table → if Valid bit = 0, triggers <strong>Page Fault</strong> trap.</li>
          <li><strong>Page Fault Handling:</strong> Save state → OS finds free frame (or evicts victim via LRU/Clock) → reads page from disk → updates page table → restarts instruction.</li>
          <li><strong>Thrashing:</strong> System spends more time swapping pages to/from disk than executing code when working set &gt; physical RAM.</li>
          <li><strong>Copy-on-Write (CoW):</strong> On <code>fork()</code>, parent and child share read-only pages until one writes, triggering a fault that copies only that page (heavily asked at <strong>Apple</strong>!).</li>
        </ul>
        <h3>4. CPU Scheduling</h3>
        <ul>
          <li><strong>Round Robin:</strong> Fair, preemptive, good response time; too small quantum causes excessive context-switch overhead.</li>
          <li><strong>SJF / SRTF:</strong> Minimizes average waiting time, but risks <strong>starvation</strong> (solved via aging).</li>
          <li><strong>MLFQ:</strong> Multi-Level Feedback Queue prioritizes interactive/IO-bound tasks dynamically (used in macOS/Windows/Linux schedulers).</li>
        </ul>
      `,
      faqs: [
        { q: 'What is the exact difference between a Process and a Thread?', a: 'A process is an independent program instance with its own virtual address space, heap, file descriptors, and PCB. A thread is a lightweight unit inside a process that shares heap/code/data/files with sibling threads while keeping its own stack, registers, and program counter. Context switching between threads is faster because page tables/TLB do not change.', companies: ['Apple', 'Google', 'Amazon', 'Meta'], diff: 'Easy' },
        { q: 'Explain Copy-on-Write (CoW) in fork() and why it matters.', a: 'When a process calls fork(), duplicating all physical RAM pages immediately is wasteful—especially if exec() runs next. CoW shares the parent pages between parent and child marked read-only. Only when either process writes to a page does a page fault fire, copying just that single page.', companies: ['Apple', 'Google', 'Meta'], diff: 'Medium' },
        { q: 'Walk through what happens on a TLB miss and a Page Fault.', a: '1) CPU emits virtual address. 2) MMU looks up VPN in TLB. 3) On TLB miss, hardware/OS walks the multi-level page table in RAM. 4) If the PTE valid bit is 1, load into TLB and access RAM. 5) If valid bit is 0, trap to OS (page fault): verify access legality, pick victim frame if RAM full (flush if dirty), read page from disk, update PTE, restart instruction.', companies: ['Apple', 'Google', 'Microsoft'], diff: 'Hard' },
        { q: 'What are the 4 Coffman conditions for Deadlock, and how do you break them?', a: '1) Mutual Exclusion (use lock-free structures/spooling). 2) Hold and Wait (acquire all resources atomically). 3) No Preemption (allow preemption/timeouts). 4) Circular Wait (enforce global lock acquisition ordering — most practical in production).', companies: ['Apple', 'Amazon', 'Meta', 'Microsoft'], diff: 'Medium' },
        { q: 'Mutex vs Binary Semaphore — when should you use each?', a: 'A Mutex provides mutual exclusion with strict ownership: only the thread that locked it can unlock it (supports priority inheritance against priority inversion). A Binary Semaphore is a signaling mechanism without ownership (e.g., Thread A signals Thread B that data is ready).', companies: ['Apple', 'Google', 'Amazon'], diff: 'Medium' },
        { q: 'What is Priority Inversion and how does Apple/RTOS prevent it?', a: 'A low-priority thread holds a lock needed by a high-priority thread, while a medium-priority thread preempts the low-priority one—effectively starving the high-priority task. Fixed via Priority Inheritance: temporarily boosting the lock holder’s priority to match the highest waiter.', companies: ['Apple', 'Microsoft'], diff: 'Hard' },
        { q: 'What is Thrashing and how can an OS detect/fix it?', a: 'Thrashing occurs when total active working sets exceed physical RAM, causing continuous page faults and near-zero CPU utilization. Mitigations: working-set model, page-fault frequency control, suspending lower-priority processes, or adding RAM.', companies: ['Google', 'Amazon', 'Meta'], diff: 'Medium' },
        { q: 'Compare User-Level vs Kernel-Level Threads.', a: 'User-level threads are scheduled in user space (ultra-fast switching, no syscall overhead), but one blocking syscall can block the whole process unless async I/O is used. Kernel-level threads are scheduled by the OS across multiple CPU cores natively.', companies: ['Apple', 'Google'], diff: 'Medium' },
        { q: 'What happens during a System Call transition from User Mode to Kernel Mode?', a: 'Process executes a trap/syscall instruction (e.g., syscall/svc) → CPU switches privilege ring (Ring 3 → Ring 0), saves user registers on kernel stack, looks up syscall number in the dispatch table, executes kernel routine, restores registers, and executes sysret back to user mode.', companies: ['Apple', 'Google', 'Microsoft'], diff: 'Hard' },
        { q: 'Explain Belady’s Anomaly in Page Replacement.', a: 'In FIFO page replacement, increasing the number of physical memory frames can paradoxically increase the number of page faults. Stack-based algorithms like LRU and Optimal never suffer from Belady’s Anomaly.', companies: ['Amazon', 'Google', 'Meta'], diff: 'Medium' }
      ],
      tests: makeTests('os', ['Apple', 'Google', 'Amazon', 'Meta', 'Microsoft'], [
        {
          title: 'Processes, Threads & Scheduling',
          questions: [
            ['Which memory region is NOT shared between two threads of the same process?', ['Heap', 'Global variables', 'Thread Stack', 'Code (Text) segment'], 2, 'Each thread has its own private stack, registers, and program counter.', 'Apple'],
            ['Which CPU scheduling algorithm minimizes average waiting time but can cause starvation?', ['Round Robin', 'FCFS', 'Shortest Job First (SJF)', 'LIFO'], 2, 'SJF/SRTF gives optimal average waiting time but may starve long jobs without aging.', 'Google'],
            ['What technique prevents starvation in priority scheduling?', ['Paging', 'Aging', 'Swapping', 'Thrashing'], 1, 'Aging gradually increases the priority of waiting processes over time.', 'Amazon'],
            ['Why is a thread context switch faster than a process context switch?', ['Threads skip CPU execution', 'Threads share the same page table / virtual address space', 'Threads never use registers', 'Threads run only in kernel mode'], 1, 'No need to swap page tables or flush the entire TLB for same-process threads.', 'Meta'],
            ['In Round Robin scheduling, making the time quantum very small causes:', ['Zero waiting time', 'Excessive context-switching overhead', 'Infinite starvation', 'Deadlock'], 1, 'Too tiny a quantum wastes CPU cycles saving/restoring contexts instead of doing useful work.', 'Microsoft']
          ]
        },
        {
          title: 'Synchronization & Deadlocks',
          questions: [
            ['Which of the following is NOT one of the four Coffman conditions for deadlock?', ['Mutual Exclusion', 'Hold and Wait', 'Preemption Allowed', 'Circular Wait'], 2, 'Deadlock requires NO preemption. Allowing preemption breaks deadlock.', 'Apple'],
            ['The most practical way to prevent Circular Wait in production code is:', ['Disable all locks', 'Acquire locks in a strict global ordering', 'Use busy waiting', 'Double RAM size'], 1, 'Consistent global lock ordering makes a cycle in the wait-for graph impossible.', 'Google'],
            ['What distinguishes a Mutex from a Binary Semaphore?', ['Mutex is slower always', 'Mutex enforces ownership (locking thread must unlock)', 'Semaphore works only on Linux', 'Mutex cannot block threads'], 1, 'Mutex tracks the owning thread (enabling priority inheritance); semaphores are for signaling.', 'Apple'],
            ['Which problem happens when a medium-priority thread preempts a low-priority lock holder blocking a high-priority thread?', ['Thrashing', 'Priority Inversion', 'Belady’s Anomaly', 'Starvation of kernel'], 1, 'Priority inversion is mitigated via Priority Inheritance or Priority Ceiling protocols.', 'Apple'],
            ['Banker’s Algorithm is used for:', ['Deadlock Detection', 'Deadlock Avoidance', 'Page Replacement', 'Disk Scheduling'], 1, 'Banker’s algorithm checks safe states before granting resource requests.', 'Amazon']
          ]
        },
        {
          title: 'Virtual Memory & Paging',
          questions: [
            ['What hardware cache accelerates virtual-to-physical address translation?', ['L1 Data Cache', 'TLB (Translation Lookaside Buffer)', 'DMA Controller', 'Branch Predictor'], 1, 'TLB caches recent VPN → PFN page table translations inside the MMU.', 'Apple'],
            ['Which page replacement algorithm suffers from Belady’s Anomaly?', ['LRU', 'Optimal', 'FIFO', 'LFU'], 2, 'FIFO is not a stack algorithm and can cause more faults with more frames.', 'Google'],
            ['What triggers a Page Fault?', ['CPU divides by zero', 'Accessing a virtual page whose valid bit is 0 (not in RAM)', 'TLB hit', 'Cache flush'], 1, 'The MMU traps to the OS to fetch the page from backing storage into physical RAM.', 'Meta'],
            ['What is Internal Fragmentation?', ['Unused memory between non-contiguous segments', 'Wasted space inside a fixed-size allocated page/block', 'Corrupted disk sectors', 'Kernel stack overflow'], 1, 'Paging eliminates external fragmentation but may waste bytes at the end of the last page.', 'Amazon'],
            ['When a process calls fork(), how does modern UNIX avoid copying all physical memory?', ['Using Swap', 'Copy-on-Write (CoW)', 'Disabling virtual memory', 'Spinlocks'], 1, 'Parent and child share read-only pages until a write triggers a private copy.', 'Apple']
          ]
        },
        {
          title: 'IPC, System Calls & Concurrency',
          questions: [
            ['Which Inter-Process Communication (IPC) mechanism is generally fastest?', ['TCP Sockets', 'Pipes', 'Shared Memory', 'Message Queues'], 2, 'Shared memory avoids copying data through the kernel once mapped into both address spaces.', 'Google'],
            ['A Zombie process is a process that has:', ['Infinite loop', 'Terminated, but its parent has not yet called wait() to reap its exit status', 'Lost its CPU forever', 'Entered kernel panic'], 1, 'Its PCB entry remains in the process table until the parent calls wait()/waitpid().', 'Meta'],
            ['What is a Race Condition?', ['Two threads running on different cores', 'Output depends unpredictably on the interleaving/timing of shared-state access', 'A slow disk read', 'A full TLB'], 1, 'Race conditions occur when concurrent read-modify-write operations lack synchronization.', 'Amazon'],
            ['What is a Spinlock best suited for?', ['Long disk I/O waits', 'Very short critical sections on multicore CPUs where sleep overhead exceeds spinning', 'Single-core systems', 'Recursive user prompts'], 1, 'Spinning avoids context-switch overhead only when lock hold time is shorter than a switch.', 'Apple'],
            ['Which CPU mode executes privileged instructions like modifying page table registers?', ['User Mode (Ring 3)', 'Kernel Mode (Ring 0)', 'Guest Browser Mode', 'Idle Mode'], 1, 'Only Kernel Mode can execute privileged instructions and directly manage hardware.', 'Microsoft']
          ]
        },
        {
          title: 'File Systems, Caching & Deep OS',
          questions: [
            ['What is the role of an inode in UNIX file systems?', ['Stores the filename string', 'Stores file metadata (permissions, size, timestamps) and disk block pointers', 'Stores RAM cache', 'Stores DNS records'], 1, 'Directory entries map filenames → inode numbers; inodes hold metadata and data block pointers.', 'Apple'],
            ['What happens when a system experiences Thrashing?', ['CPU utilization hits 100%', 'OS spends most time swapping pages between RAM and disk', 'Disk fragmentation becomes 0%', 'TLB hit rate hits 100%'], 1, 'Thrashing collapses throughput because active working sets exceed available RAM.', 'Google'],
            ['Which disk/SSD optimization reduces write amplification in modern file systems like APFS/ext4?', ['Journaling / Copy-on-Write metadata', 'Disabling caches', 'Bubble sorting sectors', 'Polling every byte'], 0, 'Journaling and CoW ensure crash consistency and minimize corrupted metadata on power loss.', 'Apple'],
            ['If a 32-bit virtual address space uses 4 KB (2^12) pages, how many virtual pages exist?', ['2^12', '2^20', '2^24', '2^32'], 1, '2^32 / 2^12 = 2^20 (about 1 million) virtual pages.', 'Amazon'],
            ['What is DMA (Direct Memory Access)?', ['CPU reads one byte per cycle from disk', 'Peripheral devices transfer data directly to/from RAM without tying up the CPU', 'Deleting unused RAM pages', 'Encrypting swap space'], 1, 'DMA frees the CPU from busy-waiting during large I/O transfers, sending an interrupt when done.', 'Meta']
          ]
        }
      ])
    },

    /* ==================== 3. DBMS & SQL ==================== */
    {
      id: 'dbms',
      category: 'Core CS',
      name: 'DBMS & SQL',
      short: 'DB',
      color: '#ffa116',
      companies: ['Amazon', 'Google', 'Meta', 'Apple', 'Microsoft'],
      summary: 'ACID, Isolation Levels, B+ Trees, Indexing, Normalization, Transactions, MVCC, Sharding & Window Functions.',
      notes: `
        <h3>1. ACID &amp; Isolation Levels</h3>
        <ul>
          <li><strong>Atomicity:</strong> All or nothing (Undo logs / WAL).</li>
          <li><strong>Consistency:</strong> Preserves invariants &amp; constraints.</li>
          <li><strong>Isolation:</strong> Concurrent transactions don't corrupt each other.</li>
          <li><strong>Durability:</strong> Committed writes survive crashes (Write-Ahead Log / fsync).</li>
        </ul>
        <p><strong>Anomalies vs Isolation Levels:</strong></p>
        <ul>
          <li><code>READ UNCOMMITTED</code> — Allows Dirty, Non-Repeatable, Phantom reads.</li>
          <li><code>READ COMMITTED</code> (Postgres default) — Prevents Dirty reads.</li>
          <li><code>REPEATABLE READ</code> (MySQL InnoDB default) — Prevents Dirty &amp; Non-Repeatable reads (InnoDB uses gap locks to prevent phantoms too).</li>
          <li><code>SERIALIZABLE</code> — Prevents all anomalies (highest safety, lowest concurrency).</li>
        </ul>
        <h3>2. Indexing &amp; B+ Trees</h3>
        <ul>
          <li><strong>B+ Tree:</strong> Balanced multi-way tree where <em>all values live in sorted, doubly-linked leaf nodes</em> → fast <code>O(log N)</code> lookup &amp; fast range scans (<code>BETWEEN</code>, <code>ORDER BY</code>).</li>
          <li><strong>Clustered vs Non-Clustered Index:</strong> Clustered stores rows physically sorted by the key (1 per table, usually PK). Secondary stores key → PK pointer.</li>
          <li><strong>Leftmost Prefix Rule:</strong> Composite index <code>(a, b, c)</code> speeds queries on <code>(a)</code>, <code>(a,b)</code>, <code>(a,b,c)</code>, NOT <code>(b,c)</code> alone.</li>
        </ul>
        <h3>3. Normalization</h3>
        <ul>
          <li><strong>1NF:</strong> Atomic column values, no repeating groups.</li>
          <li><strong>2NF:</strong> In 1NF + no partial dependency on part of a composite key.</li>
          <li><strong>3NF:</strong> In 2NF + no transitive dependency (non-key → non-key).</li>
          <li><strong>BCNF:</strong> Every determinant is a candidate key.</li>
        </ul>
      `,
      faqs: [
        { q: 'Why do relational databases use B+ Trees instead of Hash Indexes or B-Trees?', a: 'Hash indexes give O(1) equality lookups but fail on range queries (>, <, BETWEEN, ORDER BY). B+ Trees store only keys/pointers in internal nodes (higher fan-out, fewer disk I/Os) and keep all records in doubly-linked sorted leaf nodes, making range scans extremely fast.', companies: ['Google', 'Amazon', 'Meta', 'Apple'], diff: 'Medium' },
        { q: 'Explain MVCC (Multi-Version Concurrency Control).', a: 'MVCC keeps multiple timestamped row versions so readers see a consistent snapshot without acquiring locks that block writers (and writers do not block readers). Postgres and MySQL InnoDB use MVCC with undo logs/tuple headers and periodic cleanup (VACUUM/purge).', companies: ['Meta', 'Google', 'Amazon', 'Apple'], diff: 'Hard' },
        { q: 'Compare WHERE vs HAVING in SQL.', a: 'WHERE filters individual rows BEFORE GROUP BY aggregation and cannot contain aggregate functions like SUM()/COUNT(). HAVING filters aggregated groups AFTER GROUP BY.', companies: ['Amazon', 'Apple', 'Microsoft'], diff: 'Easy' },
        { q: 'What is the Leftmost Prefix Rule in composite indexes?', a: 'An index on (a, b, c) is sorted first by a, then b, then c. Therefore queries filtering on a, (a, b), or (a, b, c) use the index efficiently, while queries filtering only on b or c cannot leverage the sorted order efficiently.', companies: ['Amazon', 'Meta', 'Google'], diff: 'Medium' },
        { q: 'Explain RANK(), DENSE_RANK(), and ROW_NUMBER().', a: 'For tied scores [100, 100, 90]: ROW_NUMBER() gives [1, 2, 3]; RANK() gives [1, 1, 3] (skips rank 2); DENSE_RANK() gives [1, 1, 2] (no gaps).', companies: ['Amazon', 'Meta', 'Google', 'Apple'], diff: 'Easy' },
        { q: 'What is a Write-Ahead Log (WAL) and why is it critical for Durability?', a: 'Before modifying data pages on disk, the DB appends the change sequentially to an append-only WAL and fsyncs it. Sequential disk writes are much faster than random writes, and on crash recovery the DB replays the WAL to restore committed transactions.', companies: ['Google', 'Amazon', 'Apple'], diff: 'Hard' },
        { q: 'Explain Dirty Read, Non-Repeatable Read, and Phantom Read.', a: 'Dirty Read: reading uncommitted data that later rolls back. Non-Repeatable Read: reading the same row twice in one transaction returns different updated values. Phantom Read: re-running a range query returns newly inserted/deleted rows.', companies: ['Amazon', 'Microsoft', 'Meta'], diff: 'Medium' },
        { q: 'When should you intentionally denormalize a database schema?', a: 'In read-heavy systems (analytics, news feeds, dashboards) where multi-table JOINs become the bottleneck and slight write duplication / eventual consistency is acceptable to achieve low-latency reads.', companies: ['Meta', 'Amazon', 'Netflix'], diff: 'Medium' }
      ],
      tests: makeTests('dbms', ['Amazon', 'Google', 'Meta', 'Apple', 'Microsoft'], [
        {
          title: 'ACID, Transactions & Isolation',
          questions: [
            ['Which ACID property relies heavily on Write-Ahead Logging (WAL) to survive power loss?', ['Atomicity', 'Isolation', 'Durability', 'Consistency'], 2, 'WAL persists committed changes sequentially before updating heap pages, ensuring durability.', 'Amazon'],
            ['Which isolation level prevents Dirty Reads but still allows Non-Repeatable Reads?', ['READ UNCOMMITTED', 'READ COMMITTED', 'REPEATABLE READ', 'SERIALIZABLE'], 1, 'READ COMMITTED only exposes committed rows, so a second read may see a newly committed update.', 'Google'],
            ['What is a Phantom Read?', ['Reading uncommitted rolled-back data', 'A second execution of a range query sees newly inserted/deleted rows', 'Deleting a foreign key', 'Index corruption'], 1, 'Phantom reads involve new rows appearing/disappearing in a range predicate within a transaction.', 'Meta'],
            ['What is the key benefit of MVCC?', ['Zero disk usage', 'Readers do not block writers and writers do not block readers', 'Eliminates primary keys', 'Replaces SQL'], 1, 'Readers consume a consistent snapshot without shared read locks blocking concurrent updates.', 'Apple'],
            ['Which SQL command commits a transaction permanently?', ['ROLLBACK', 'SAVEPOINT', 'COMMIT', 'GRANT'], 2, 'COMMIT finalizes all statements in the current transaction.', 'Microsoft']
          ]
        },
        {
          title: 'Indexing & B+ Trees',
          questions: [
            ['Why are B+ Trees preferred over Hash Indexes for relational DB primary indexes?', ['Hash uses more CPU', 'B+ Trees support sorted range queries (BETWEEN, ORDER BY)', 'Hash cannot index strings', 'B+ Trees need zero memory'], 1, 'Doubly-linked sorted leaf nodes make range scans fast in O(log N + K).', 'Google'],
            ['Given composite index (A, B, C), which WHERE clause cannot efficiently use the leftmost prefix?', ['WHERE A = 1', 'WHERE A = 1 AND B = 2', 'WHERE B = 2 AND C = 3', 'WHERE A = 1 AND B = 2 AND C = 3'], 2, 'Skipping leading column A breaks the leftmost prefix ordering.', 'Amazon'],
            ['How many clustered indexes can a single table typically have?', ['Unlimited', 'Exactly 1', '2', '4'], 1, 'Physical row order on disk can only be sorted one way.', 'Microsoft'],
            ['What is a Covering Index?', ['Index covering every table', 'Index containing all columns required by a query so table lookup is skipped', 'Encrypted index', 'Dropped index'], 1, 'Covering indexes enable Index-Only Scans without fetching base heap rows.', 'Meta'],
            ['Why can adding too many indexes hurt write performance?', ['Reads fail', 'Every INSERT/UPDATE/DELETE must update every relevant index structure', 'Joins stop working', 'SQL syntax changes'], 1, 'Each write incurs extra B+ Tree updates and disk I/O per secondary index.', 'Apple']
          ]
        },
        {
          title: 'SQL Queries, Joins & Window Functions',
          questions: [
            ['Which clause filters groups AFTER GROUP BY aggregation?', ['WHERE', 'HAVING', 'ORDER BY', 'DISTINCT'], 1, 'WHERE filters rows pre-aggregation; HAVING filters groups post-aggregation.', 'Amazon'],
            ['For scores [100, 100, 90], what does DENSE_RANK() OVER (ORDER BY score DESC) return?', ['1, 2, 3', '1, 1, 3', '1, 1, 2', '1, 2, 2'], 2, 'DENSE_RANK leaves no gaps after ties.', 'Google'],
            ['Which join returns all rows from the left table and matched rows (or NULLs) from the right?', ['INNER JOIN', 'LEFT OUTER JOIN', 'RIGHT JOIN', 'CROSS JOIN'], 1, 'LEFT JOIN preserves every row from the left table.', 'Meta'],
            ['What is the key difference between UNION and UNION ALL?', ['UNION ALL is slower', 'UNION removes duplicate rows; UNION ALL keeps all rows', 'UNION allows different column counts', 'No difference'], 1, 'UNION performs deduplication (sort/hash), making UNION ALL faster when duplicates are fine.', 'Apple'],
            ['Which command removes all rows quickly without logging individual row deletions in most DBs?', ['DELETE', 'TRUNCATE', 'UPDATE', 'SELECT'], 1, 'TRUNCATE is DDL that deallocates data pages quickly and resets identity counters.', 'Microsoft']
          ]
        },
        {
          title: 'Normalization & Schema Design',
          questions: [
            ['A table violates 2NF if it has:', ['Duplicate primary keys', 'A partial dependency of a non-key attribute on part of a composite PK', 'Null values', 'Foreign keys'], 1, '2NF removes partial dependencies on composite primary keys.', 'Amazon'],
            ['A table violates 3NF if it has:', ['Atomic values', 'A transitive dependency (non-key → non-key)', 'Integer keys', 'Indexes'], 1, '3NF requires non-key attributes to depend only on candidate keys.', 'Google'],
            ['BCNF is strictly stronger than:', ['1NF only', '3NF', 'NoSQL', 'WAL'], 1, 'In BCNF, every functional dependency’s left-hand side must be a superkey.', 'Microsoft'],
            ['When is denormalization typically justified?', ['Always', 'Read-heavy workloads where join latency is the bottleneck', 'Write-heavy banking ledgers', 'To enforce strict foreign keys'], 1, 'Denormalization trades write duplication for faster read queries.', 'Meta'],
            ['Which constraint guarantees referential integrity between two tables?', ['CHECK', 'UNIQUE', 'FOREIGN KEY', 'NOT NULL'], 2, 'FOREIGN KEY ensures child references match existing parent rows.', 'Apple']
          ]
        },
        {
          title: 'Distributed DBs, Sharding & Scaling',
          questions: [
            ['What is Horizontal Partitioning (Sharding)?', ['Splitting columns into tables', 'Splitting rows across multiple database nodes using a shard key', 'Adding RAM', 'Backing up logs'], 1, 'Sharding distributes subsets of rows across independent nodes for horizontal write scaling.', 'Meta'],
            ['According to CAP theorem, during a network Partition (P), a distributed DB must choose between:', ['Atomicity & Indexing', 'Consistency (C) & Availability (A)', 'Speed & Encryption', 'SQL & JSON'], 1, 'Under a partition, a system either rejects writes to stay consistent (CP) or serves possibly stale data (AP).', 'Google'],
            ['What is the classic drawback of Read Replicas with asynchronous replication?', ['No reads allowed', 'Replication lag causing stale reads immediately after a write', 'Data loss on indexes', 'Higher CPU on client'], 1, 'A user writing to the primary and immediately reading from a lagging replica may not see their own write.', 'Amazon'],
            ['Which technique avoids rehashing almost all keys when adding/removing a DB shard?', ['Modulo hashing', 'Consistent Hashing', 'Bubble sort', 'Linear scan'], 1, 'Consistent hashing moves only ~K/N keys when nodes join or leave the ring.', 'Apple'],
            ['Why are UUIDv4 primary keys often slower than sequential IDs in InnoDB B+ Trees?', ['UUIDs cannot be compared', 'Random insertions cause frequent B+ Tree page splits and fragmentation', 'UUIDs disable WHERE', 'UUIDs require triggers'], 1, 'Time-ordered IDs (UUIDv7 / Snowflake) append sequentially near the right leaf edge, avoiding page splits.', 'Netflix']
          ]
        }
      ])
    },

    /* ==================== 4. OBJECT-ORIENTED PROGRAMMING (OOP) ==================== */
    {
      id: 'oop',
      category: 'Core CS',
      name: 'Object-Oriented Programming',
      short: 'OOP',
      color: '#b388ff',
      companies: ['Apple', 'Amazon', 'Google', 'Microsoft', 'Meta'],
      summary: '4 Pillars, SOLID Principles, Virtual Functions, vtable, Abstract vs Interface, Composition vs Inheritance & Design Patterns.',
      notes: `
        <h3>1. Four Pillars of OOP</h3>
        <ul>
          <li><strong>Encapsulation:</strong> Bundling data + methods and hiding internal state behind access modifiers.</li>
          <li><strong>Abstraction:</strong> Exposing essential behavior via clean interfaces while hiding implementation details.</li>
          <li><strong>Inheritance:</strong> Reusing/extending behavior (<em>IS-A</em> relationship). Prefer composition for flexibility.</li>
          <li><strong>Polymorphism:</strong> Compile-time (overloading/templates) &amp; Runtime (overriding via <strong>vtable / vptr</strong>).</li>
        </ul>
        <h3>2. SOLID Principles</h3>
        <ul>
          <li><strong>S — Single Responsibility:</strong> One class, one reason to change.</li>
          <li><strong>O — Open/Closed:</strong> Open for extension, closed for modification.</li>
          <li><strong>L — Liskov Substitution:</strong> Subclasses must honor base-class contracts without breaking expectations.</li>
          <li><strong>I — Interface Segregation:</strong> Prefer small, focused interfaces over fat monolithic ones.</li>
          <li><strong>D — Dependency Inversion:</strong> Depend on abstractions, not concrete implementations.</li>
        </ul>
        <h3>3. Core Patterns Asked Frequently</h3>
        <ul>
          <li><strong>Singleton:</strong> Single global instance (double-checked locking / static local).</li>
          <li><strong>Factory / Abstract Factory:</strong> Decouple object creation from callers.</li>
          <li><strong>Strategy:</strong> Swap algorithms dynamically at runtime via shared interface.</li>
          <li><strong>Observer:</strong> Publish-subscribe event notification (UI bindings, event buses).</li>
          <li><strong>Decorator:</strong> Add responsibilities dynamically without subclass explosion.</li>
        </ul>
      `,
      faqs: [
        { q: 'How does Runtime Polymorphism work under the hood in C++?', a: 'Classes with virtual methods have a compiler-generated vtable (array of function pointers). Each object stores a hidden vptr pointing to its class’s vtable. Calling a virtual method via base pointer dereferences obj->vptr to invoke the derived override at runtime.', companies: ['Apple', 'Google', 'Microsoft'], diff: 'Medium' },
        { q: 'Why should destructors in polymorphic base classes be virtual?', a: 'If you delete a derived object through a base pointer and the base destructor is non-virtual, only the base destructor runs—leaking derived resources and causing Undefined Behavior.', companies: ['Apple', 'Amazon', 'Google'], diff: 'Medium' },
        { q: 'Why does OOP guidance say "Prefer Composition over Inheritance"?', a: 'Deep inheritance hierarchies tightly couple subclasses to base implementation details and cause fragile base class bugs. Composition (HAS-A) lets you swap behaviors flexibly at runtime using interfaces (e.g., Strategy pattern).', companies: ['Apple', 'Amazon', 'Meta'], diff: 'Medium' },
        { q: 'Explain the Liskov Substitution Principle with the Square–Rectangle trap.', a: 'A Rectangle allows setting width and height independently. Subclassing Square overrides setters to mutate both dimensions, breaking callers expecting area = w * h after setWidth(5). Therefore Square should not inherit from a mutable Rectangle.', companies: ['Amazon', 'Microsoft', 'Google'], diff: 'Medium' },
        { q: 'Abstract Class vs Interface — when do you choose each?', a: 'Use an Abstract Class for tightly related classes sharing common state/fields and partial implementation (IS-A). Use an Interface (or Swift Protocol) to define a capability contract across unrelated classes (CAN-DO).', companies: ['Apple', 'Amazon', 'Microsoft'], diff: 'Easy' },
        { q: 'What is the Diamond Problem and how do C++/Java solve it?', a: 'When D inherits from B and C, both inheriting from A, D gets ambiguous duplicate copies of A. C++ resolves it via virtual inheritance (single shared A subobject). Java disallows multiple class inheritance and requires overriding conflicting interface default methods.', companies: ['Apple', 'Google', 'Amazon'], diff: 'Medium' },
        { q: 'Shallow Copy vs Deep Copy — why does it matter?', a: 'Shallow copy duplicates pointer values so both objects share the same heap resource (double-free risk). Deep copy allocates independent copies of all owned heap memory.', companies: ['Apple', 'Microsoft'], diff: 'Easy' },
        { q: 'How do you implement a thread-safe Singleton cleanly?', a: 'In C++11+, use a function-local static variable (Meyers’ Singleton — guaranteed thread-safe initialization). In Java, use an enum Singleton or volatile double-checked locking.', companies: ['Apple', 'Amazon', 'Google'], diff: 'Medium' }
      ],
      tests: makeTests('oop', ['Apple', 'Amazon', 'Google', 'Microsoft', 'Meta'], [
        {
          title: 'Pillars & Core Concepts',
          questions: [
            ['What mechanism enables dynamic dispatch for virtual methods in C++?', ['Macro expansion', 'vtable and vptr', 'Static linking', 'Template specialization'], 1, 'Objects carry a hidden vptr referencing their class’s vtable of function pointers.', 'Apple'],
            ['Why must a polymorphic base class declare a virtual destructor?', ['Improves compile speed', 'Ensures derived destructors run when deleting via base pointer', 'Allows private constructors', 'Prevents inheritance'], 1, 'Non-virtual base destructors cause partial destruction and resource leaks.', 'Apple'],
            ['Method Overloading is an example of:', ['Runtime Polymorphism', 'Compile-time Polymorphism', 'Encapsulation', 'Multiple Inheritance'], 1, 'The compiler selects the overload statically from parameter signatures.', 'Amazon'],
            ['Bundling data and methods while hiding internal representation is:', ['Encapsulation', 'Inheritance', 'Dispatch', 'Reflection'], 0, 'Encapsulation protects invariants behind clean access boundaries.', 'Google'],
            ['What is a Deep Copy?', ['Copying only pointers', 'Cloning the object AND recursively allocating copies of referenced heap objects', 'Deleting old pointers', 'Static binding'], 1, 'Deep copy prevents shared mutable state and double-free bugs.', 'Microsoft']
          ]
        },
        {
          title: 'SOLID Principles',
          questions: [
            ['The "O" in SOLID (Open/Closed Principle) states classes should be:', ['Open for deletion, closed for reads', 'Open for extension, closed for modification', 'Open for inheritance only', 'Closed to interfaces'], 1, 'Extend behavior via new implementations rather than editing tested core code.', 'Amazon'],
            ['The Square-subclassing-Rectangle violation illustrates which principle?', ['SRP', 'Liskov Substitution Principle (LSP)', 'ISP', 'DIP'], 1, 'Derived types must preserve the behavioral contract expected of base types.', 'Google'],
            ['Breaking a giant God-interface into smaller focused interfaces follows:', ['ISP (Interface Segregation)', 'Singleton', 'Deep Copy', 'Factory'], 0, 'Clients should not be forced to depend on methods they do not use.', 'Microsoft'],
            ['High-level modules depending on abstractions rather than concrete classes is:', ['DIP (Dependency Inversion)', 'Encapsulation', 'Overloading', 'Diamond Problem'], 0, 'DIP decouples business logic from concrete infrastructure details.', 'Meta'],
            ['A class should have only one reason to change defines:', ['SRP (Single Responsibility)', 'LSP', 'OCP', 'Polymorphism'], 0, 'SRP improves cohesion and maintainability.', 'Apple']
          ]
        },
        {
          title: 'Design Patterns',
          questions: [
            ['Which pattern lets you swap sorting/payment algorithms dynamically at runtime?', ['Singleton', 'Strategy', 'Prototype', 'Facade'], 1, 'Strategy encapsulates interchangeable behaviors behind a common interface.', 'Amazon'],
            ['Which pattern notifies dependent UI components automatically whenever model state changes?', ['Observer', 'Builder', 'Adapter', 'Flyweight'], 0, 'Observer implements one-to-many publish/subscribe notifications.', 'Apple'],
            ['Which pattern adds features to an object dynamically by wrapping it?', ['Decorator', 'Singleton', 'Iterator', 'Command'], 0, 'Decorator avoids subclass explosion by composing wrappers implementing the same interface.', 'Google'],
            ['Which pattern converts an incompatible interface into one the client expects?', ['Adapter', 'State', 'Mediator', 'Proxy'], 0, 'Adapter wraps an existing class to match the required interface contract.', 'Microsoft'],
            ['Which pattern constructs complex objects step-by-step with readable fluent calls?', ['Builder', 'Observer', 'Visitor', 'Composite'], 0, 'Builder avoids telescoping constructors for objects with many optional parameters.', 'Meta']
          ]
        },
        {
          title: 'Memory, Inheritance & Edge Cases',
          questions: [
            ['How does C++ resolve the Diamond Problem of multiple inheritance?', ['Abstract keyword', 'Virtual inheritance', 'Namespaces', 'Friend functions'], 1, 'Virtual inheritance ensures a single shared base subobject.', 'Apple'],
            ['What is Object Slicing in C++?', ['Splitting a string', 'Assigning a derived object by value to a base variable, dropping derived fields', 'Deleting a pointer twice', 'Casting void*'], 1, 'Pass polymorphic objects by pointer or reference to prevent slicing.', 'Google'],
            ['Composition represents which relationship?', ['IS-A', 'HAS-A', 'THROWS-A', 'EXTENDS-A'], 1, 'Composition builds complex behavior by holding references to collaborator objects.', 'Amazon'],
            ['In Swift/Objective-C (Apple platforms), how does ARC prevent memory leaks between two objects referencing each other?', ['Stop-the-world GC', 'weak / unowned references to break retain cycles', 'Deleting stack memory', 'Manual malloc only'], 1, 'Marking one side weak/unowned breaks strong reference cycles under ARC.', 'Apple'],
            ['A pure virtual function in C++ makes its class:', ['Final', 'Abstract (cannot be instantiated directly)', 'Static', 'Inline'], 1, 'Classes with at least one pure virtual (= 0) method are abstract.', 'Microsoft']
          ]
        },
        {
          title: 'Clean Design & Production OOP',
          questions: [
            ['Which technique allows unit testing a service by swapping real DB clients with mocks?', ['Global static singletons', 'Dependency Injection', 'Private inheritance', 'Goto jumps'], 1, 'Injecting dependencies against interfaces makes testing and swapping implementations trivial.', 'Google'],
            ['What does the Law of Demeter discourage?', ['Interfaces', 'Long chained access like a.getB().getC().doWork() (tight coupling)', 'Unit tests', 'Constructors'], 1, 'An object should talk only to its immediate collaborators.', 'Amazon'],
            ['Which principle explains using immutable value objects to eliminate concurrency bugs?', ['Thread-safety via immutability', 'Diamond inheritance', 'Object slicing', 'Fragile base class'], 0, 'Immutable objects cannot be mutated after construction, eliminating race conditions on reads.', 'Apple'],
            ['When is a class marked `final` (or `sealed`) useful?', ['Never', 'Prevent unintended subclassing and allow compiler devirtualization', 'Disable constructors', 'Force heap allocation'], 1, 'Marking classes final communicates intent and enables static dispatch optimizations.', 'Apple'],
            ['What is the Fragile Base Class problem?', ['Base class uses too much RAM', 'Innocent changes in a base class unexpectedly break derived subclasses', 'Syntax error', 'Missing semicolon'], 1, 'A classic argument for favoring composition over deep inheritance.', 'Meta']
          ]
        }
      ])
    },

    /* ==================== 5. SYSTEM DESIGN (HLD & LLD) ==================== */
    {
      id: 'sd',
      category: 'System Design',
      name: 'System Design (HLD & LLD)',
      short: 'SD',
      color: '#ff7b72',
      companies: ['Apple', 'Google', 'Amazon', 'Meta', 'Netflix'],
      summary: 'Load Balancing, Caching, Consistent Hashing, Rate Limiters, Message Queues, CDN, URL Shortener & Scaling.',
      notes: `
        <h3>1. Core Building Blocks</h3>
        <ul>
          <li><strong>Load Balancers:</strong> L4 (TCP/UDP, ultra-fast) vs L7 (HTTP-aware routing by path/header/cookie).</li>
          <li><strong>Caching Strategies:</strong> Cache-Aside (lazy load), Write-Through (sync DB+cache), Write-Back (async flush — fast writes, risk on crash).</li>
          <li><strong>Consistent Hashing:</strong> Minimizes key remapping when cache/DB nodes join or leave (virtual nodes balance load evenly).</li>
          <li><strong>Message Queues (Kafka/SQS):</strong> Decouple producers/consumers, smooth traffic spikes, enable retries &amp; dead-letter queues.</li>
        </ul>
        <h3>2. Rate Limiting Algorithms</h3>
        <ul>
          <li><strong>Token Bucket:</strong> Smooth rate + allows controlled bursts (popular at <strong>Amazon/Stripe</strong>).</li>
          <li><strong>Leaky Bucket:</strong> Constant outflow rate, drops overflow.</li>
          <li><strong>Sliding Window Log / Counter:</strong> Accurate boundary enforcement without fixed-window spikes.</li>
        </ul>
        <h3>3. Classic FAANG &amp; Apple Design Blueprint</h3>
        <ul>
          <li><strong>Step 1:</strong> Clarify functional &amp; non-functional requirements (scale, latency, consistency).</li>
          <li><strong>Step 2:</strong> Back-of-the-envelope estimates (QPS, storage, bandwidth).</li>
          <li><strong>Step 3:</strong> API contract &amp; data model.</li>
          <li><strong>Step 4:</strong> High-level diagram (Client → CDN → LB → Services → Cache/DB/Queue).</li>
          <li><strong>Step 5:</strong> Deep dive into bottlenecks, failover, replication, hot keys, and security.</li>
        </ul>
      `,
      faqs: [
        { q: 'How would you design a URL Shortener (bit.ly / TinyURL)?', a: 'Use base62 encoding of a globally unique ID (Snowflake / distributed counter) or hash+collision check. Store mapping in a sharded KV/SQL DB. Put hot short codes behind Redis cache (80/20 rule) and return 301 (browser caches permanently) or 302 (needed if tracking every click analytics).', companies: ['Google', 'Amazon', 'Meta', 'Apple'], diff: 'Medium' },
        { q: 'Compare Cache-Aside vs Write-Through vs Write-Back.', a: 'Cache-Aside: app checks cache, on miss reads DB and populates cache (resilient if cache dies). Write-Through: writes go synchronously to cache and DB (consistent, higher write latency). Write-Back: writes go to cache and flush asynchronously to DB (fastest writes, risk of data loss on crash).', companies: ['Amazon', 'Meta', 'Apple', 'Netflix'], diff: 'Medium' },
        { q: 'What is a Thundering Herd (Cache Stampede) and how do you stop it?', a: 'When a popular key expires simultaneously, thousands of requests miss cache and hammer the DB at once. Mitigations: mutex/singleflight request coalescing, jittered TTLs, or early background refresh before expiration.', companies: ['Meta', 'Apple', 'Netflix', 'Amazon'], diff: 'Hard' },
        { q: 'How does Consistent Hashing work with Virtual Nodes?', a: 'Both servers and keys hash onto a circular ring [0, 2^32-1]. Each key maps clockwise to the next server. Adding/removing a node reassigns only ~K/N keys. Virtual nodes place multiple ring tokens per physical server to prevent hot-spot skew.', companies: ['Amazon', 'Google', 'Apple', 'Netflix'], diff: 'Medium' },
        { q: 'Design a Rate Limiter for an API Gateway.', a: 'Use Redis + atomic Lua script implementing Token Bucket or Sliding Window Counter keyed by user_id/IP. Return HTTP 429 Too Many Requests with Retry-After headers. Handle distributed failover cleanly (fail-open vs fail-closed based on sensitivity).', companies: ['Amazon', 'Google', 'Apple', 'Meta'], diff: 'Medium' },
        { q: 'Explain Push vs Pull (Fan-out on Write vs Read) for a Social News Feed.', a: 'Fan-out on Write (Push): precompute followers’ timelines on post — ultra-fast reads, bad for celebrities with millions of followers. Fan-out on Read (Pull): merge at read time. Production uses a hybrid: Push for normal users, Pull for celebrity accounts.', companies: ['Meta', 'Google', 'Netflix'], diff: 'Hard' },
        { q: 'How do you handle Idempotency in a distributed payment API?', a: 'Require clients to send a unique Idempotency-Key header. Store the key and final response inside a DB transaction/Redis. Duplicate retries with the same key return the cached outcome without double-charging.', companies: ['Amazon', 'Apple', 'Google'], diff: 'Medium' },
        { q: 'L4 Load Balancer vs L7 Load Balancer — when to use each?', a: 'L4 routes purely on IP/port without inspecting payload (minimal CPU, huge throughput). L7 terminates TLS/HTTP and routes based on URL path, headers, cookies, or gRPC methods (essential for microservices, A/B tests, canary deploys).', companies: ['Apple', 'Google', 'Amazon'], diff: 'Easy' }
      ],
      tests: makeTests('sd', ['Apple', 'Google', 'Amazon', 'Meta', 'Netflix'], [
        {
          title: 'Caching & Performance',
          questions: [
            ['What causes a Cache Stampede (Thundering Herd)?', ['Too much RAM', 'A hot key expires and thousands of concurrent misses hit the DB at once', 'TLS handshake fails', 'DNS TTL is long'], 1, 'Mitigate with request coalescing (singleflight), jittered TTLs, or background refresh.', 'Meta'],
            ['Which caching pattern risks data loss if the cache crashes before flushing?', ['Cache-Aside', 'Write-Through', 'Write-Back (Write-Behind)', 'Read-Through'], 2, 'Write-Back acknowledges writes before async DB persistence completes.', 'Amazon'],
            ['Which eviction policy removes the item not accessed for the longest time?', ['FIFO', 'LRU', 'MRU', 'Random'], 1, 'LRU combines a hash map and doubly linked list for O(1) get/put.', 'Apple'],
            ['Why add random jitter to cache TTLs?', ['Encrypt keys', 'Prevent synchronized expiration spikes across many keys', 'Shrink payload', 'Replace load balancers'], 1, 'Staggered expiration smooths DB load over time.', 'Netflix'],
            ['What is a CDN primarily used for?', ['Running SQL transactions', 'Serving static/edge-cached content geographically close to users to cut latency', 'Storing passwords', 'Compiling C++'], 1, 'Edge PoPs reduce round-trip latency and offload origin servers.', 'Apple']
          ]
        },
        {
          title: 'Scaling, Load Balancing & Hashing',
          questions: [
            ['Why use Consistent Hashing instead of hash(key) % N?', ['Faster MD5', 'Adding/removing a node moves only ~K/N keys instead of nearly all keys', 'Uses less RAM', 'Encrypts traffic'], 1, 'Ring hashing prevents mass cache misses during cluster resizing.', 'Amazon'],
            ['Why do Consistent Hashing rings use Virtual Nodes?', ['Save disk space', 'Ensure even key distribution and handle heterogeneous server capacities', 'Disable TCP', 'Speed up JSON'], 1, 'Multiple tokens per physical server eliminate hash skew.', 'Google'],
            ['Which load balancer can route based on HTTP URL path `/api/v1/payments`?', ['L4 Load Balancer', 'L7 Load Balancer', 'ARP Switch', 'NIC'], 1, 'L7 parses HTTP headers, paths, and cookies.', 'Apple'],
            ['Why make web servers stateless?', ['Lower HTML size', 'Any server can handle any request, enabling effortless horizontal autoscaling', 'Disables TLS', 'Avoids DNS'], 1, 'Externalizing session state to Redis/DB lets instances scale up/down freely.', 'Meta'],
            ['What HTTP status code should a Rate Limiter return when throttling a client?', ['200 OK', '404 Not Found', '429 Too Many Requests', '500 Internal Server Error'], 2, 'HTTP 429 communicates rate limiting clearly alongside Retry-After.', 'Google']
          ]
        },
        {
          title: 'Queues, Async & Reliability',
          questions: [
            ['What is the main purpose of a Dead-Letter Queue (DLQ)?', ['Speed up DNS', 'Isolate repeatedly failing messages for inspection without blocking healthy traffic', 'Encrypt logs', 'Cache HTML'], 1, 'After max retries, poison messages move to a DLQ for debugging/replay.', 'Amazon'],
            ['How do APIs prevent duplicate charges when a client retries a timed-out POST request?', ['Return 404', 'Use an Idempotency-Key stored with the transaction result', 'Disable retries', 'Use UDP'], 1, 'Idempotency keys ensure repeated requests yield the exact same effect once.', 'Apple'],
            ['Which pattern stops cascading failures when a downstream microservice slows down?', ['Infinite retry loop', 'Circuit Breaker', 'Global Mutex', 'Polling'], 1, 'A Circuit Breaker fails fast once error rates trip, giving downstream services time to recover.', 'Netflix'],
            ['Why add exponential backoff + jitter to client retries?', ['Increase bandwidth', 'Avoid synchronized retry storms hammering a recovering service', 'Replace TLS', 'Speed up GC'], 1, 'Jitter spreads retry attempts over time.', 'Google'],
            ['What delivery guarantee do systems like Kafka commonly provide with consumer retries?', ['Exactly-once automatically everywhere', 'At-least-once (requiring idempotent consumers)', 'At-most-never', 'No guarantee'], 1, 'At-least-once delivery prevents silent drops; consumers deduplicate idempotently.', 'Meta']
          ]
        },
        {
          title: 'Classic System Design Case Studies',
          questions: [
            ['In a URL shortener, which redirect code should you return if you need accurate click analytics?', ['301 Moved Permanently', '302 Found (Temporary)', '204 No Content', '403 Forbidden'], 1, '301 is cached aggressively by browsers, bypassing your server on future clicks; 302 hits your server.', 'Google'],
            ['How many characters does a 7-character Base62 short URL support?', ['~10 million', '~3.5 trillion', '~1 billion', '~100 thousand'], 1, '62^7 ≈ 3.52 trillion unique codes.', 'Amazon'],
            ['For a social feed, how do systems handle celebrity accounts with 50M followers?', ['Push to all 50M on write', 'Hybrid: Push for normal users, Pull at read-time for celebrities', 'Store in cookies', 'Disable likes'], 1, 'Fan-out on write to 50M inboxes causes huge write amplification.', 'Meta'],
            ['What protocol is ideal for low-latency bidirectional chat messaging?', ['HTTP/1.0', 'WebSockets', 'SMTP', 'FTP'], 1, 'WebSockets maintain a persistent full-duplex connection for instant message delivery.', 'Apple'],
            ['Which data structure efficiently answers "nearby drivers within 5 km"?', ['Singly linked list', 'Geohash / Quadtree / S2 cells', 'Stack', 'Bit array'], 1, 'Spatial indexes partition 2D coordinates so radius lookups hit only neighboring cells.', 'Google']
          ]
        },
        {
          title: 'Distributed Systems Deep Dive',
          questions: [
            ['What problem does the Two-Phase Commit (2PC) protocol suffer from?', ['Zero latency', 'Blocking coordinator single point of failure holding locks', 'No atomicity', 'Requires UDP'], 1, 'If the coordinator crashes mid-commit, participants may remain locked indefinitely.', 'Google'],
            ['Which alternative to 2PC coordinates microservices via local transactions + compensating actions?', ['Saga Pattern', 'Bubble Sort', 'ARP', 'LRU'], 0, 'Sagas execute steps sequentially and trigger rollback compensations on failure.', 'Amazon'],
            ['What is a Bloom Filter used for?', ['Exact sorting', 'Space-efficient probabilistic membership test (zero false negatives)', 'Password hashing', 'Compression'], 1, 'If a Bloom filter says "not present", the key definitely does not exist—saving expensive DB lookups.', 'Apple'],
            ['Why are Snowflake IDs popular over auto-increment SQL IDs at scale?', ['Smaller than 1 byte', 'Generate globally unique, roughly time-ordered 64-bit IDs without central DB lock', 'Never use timestamps', 'Require joins'], 1, 'Timestamp + worker ID + sequence generates distributed K-sorted IDs fast.', 'Meta'],
            ['Which metric matters most for tail user experience in large-scale systems?', ['Minimum latency', 'Average latency', 'p95 / p99 latency', 'Median disk size'], 2, 'Tail latency (p99) captures the slowest 1% of requests that hurt real users and fan-out calls.', 'Netflix']
          ]
        }
      ])
    }
  ];
})();
