// Shared by fastfetch and contact-me.txt.
const contacts = [
  ['email', 'seanks2004@gmail.com', 'mailto:seanks2004@gmail.com'],
  ['github', 'sean-ks', 'https://github.com/sean-ks'],
  ['linkedin', 'seanshiroma', 'https://linkedin.com/in/seanshiroma'],
];

// Everything the terminal can ls and cat: a string is a text file, an object a folder, { link } a binary file that open launches, { generated: 'novig' } the Novig stats.
window.SITE = {
  user: 'guest',
  host: 'sean',
  home: '/home/guest',

  fetch: ['Sean Shiroma', 'Quant Trader/Software Engineer', 'New York', 'Stony Brook University', 'Computer Science'],
  contacts,

  fs: {
    'about-me.txt':
`Quant Trader/Software Engineer based in New York. Studying Computer Science at Stony Brook University.

My work spans full-stack development, trading systems, machine learning, cryptography, systems programming, distributed systems, and storage systems.

If you want to reach out, contact seanks2004@gmail.com.
`,

    'contact-me.txt': contacts.map(([label, , link]) => label.padEnd(10) + link.replace(/^mailto:/, '') + '\n').join(''),

    'education.txt':
`Stony Brook University
B.S. with Honors in Computer Science

GPA  3.94 / 4.0

Coursework
- Graduate Operating Systems
- Graduate Computer Architecture
- Cloud Computing
- Computer Networks
- Software Development
- Theory of Computation (Honors)
- Analysis of Algorithms (Honors)
- Probability Theory
- Data Structures and Algorithms
`,

    'skills.txt':
`languages   C, C++, Java, Python, Go, SQL, JavaScript/TypeScript, Bash, OCaml
frameworks  Spring (Boot, Batch), Django, Node.js, Next.js, FastAPI, gRPC, Kafka, Flink, OpenTelemetry, PyTorch, NumPy
databases   PostgreSQL, Oracle, Snowflake, ScyllaDB, MongoDB, Redis, SQLite, InfluxDB, VictoriaMetrics
cloud       AWS, GCP, Docker, Kubernetes, OpenShift, Nginx, Jenkins, Prometheus, Grafana
tools       Git, Linux, GDB, QEMU, CUDA, k6, pm2
`,

    'novig-stats.txt': { generated: 'novig' },

    experience: {
      'full-time': {
        'white-swan-predicts.txt':
`White Swan Predicts
Quant Trader
Dec 2026 – present

- Trading and market making on Kalshi, Polymarket, and Novig.
`,

        'lbtrading.txt':
`Lukacsy-Bhowmik Trading
Member / Quant Developer / Software Engineer · Stony Brook, NY
Sep 2026 – Dec 2026

- Acquired by White Swan Data/Predicts.
- Market making on Novig: https://www.lbtrading.com/stats/novig
- Researched and tested strategies.
- Used Python, Redis, pm2, EC2.

Trading stats: cat ~/novig-stats.txt
`,
      },

      internships: {
        'citi.txt':
`Citi
Technology Application Development Intern · New York, NY
Jun 2026 – Aug 2026

- Worked on the observability platform for Citi's exchange-traded derivatives clearing system (post-trading system), processing 2 million trades a day.
- Used Java, Kafka, Flink, OpenTelemetry, Prometheus, Grafana, OpenShift/K8s.
`,

        'src.txt':
`SRC Inc.
Software Engineer Intern · Syracuse, NY (remote)
Feb 2026 – May 2026

- Worked on a performance monitoring platform.
- Used Python, C++, InfluxDB.
`,

        'broadridge.txt':
`Broadridge Financial Solutions
Software Engineer Intern · New York, NY
Jun 2025 – Aug 2025

- Implemented and integrated a disaster recovery database for a major bank's financial data platform.
- Used Java, Oracle 19c, Spring, Snowflake.
`,
      },

      research: {
        'fsl.txt':
`File Systems & Storage Lab, Stony Brook University
Research Fellow · Stony Brook, NY
Aug 2025 – present

- Researched and worked on a distributed key management system for century-scale archival data.
- Currently working on Approximate SNARKs for Verifiable ML.
- Used Python, C++, gRPC, SQLite, MP-SPDZ.
`,
      },
    },

    projects: {
      'polymarket-weather-trading.txt':
`Polymarket Weather Trading
Jun 2026 – present

- Built a system that trades weather markets on Polymarket using my own machine learning model based on the transformer architecture.
- Used Python, PyTorch, NumPy, CUDA.
`,

      'riscv-kernel.txt':
`RISC-V Kernel
Jan 2026 – May 2026

- Built a non-trivial RISC-V operating system modeled on Linux and FreeBSD for my graduate operating systems class.
- Used C, QEMU, GDB, RISC-V toolchain.
`,

      'discord-clone.txt':
`Discord Clone
Mar 2026 – May 2026

- Created a Discord clone for a cloud computing class that handled 5k concurrent users and 500 msgs/s, and wrote the Go backend that handles messages.
- Used Python, Go, ScyllaDB, Postgres, Django, Redis, Docker, Nginx, k6, VictoriaMetrics.
`,

      'seawolf-accessibility.txt':
`Seawolf Accessibility
Winter 2025
https://github.com/tarunvaid05/Seawolf-Accessibility

- Wrote an accessible campus navigation website for a hackathon, and wrote the C code that parses OpenStreetMap graph data to compute shortest paths.
- Learned a lot and made a lot of mistakes :(
- Used Python, C, Next.js, FastAPI, NumPy, Google Maps API.
`,
    },

    '.bashrc':
`#
# ~/.bashrc
#

# If not running interactively, don't do anything
[[ $- != *i* ]] && return

alias ls='ls --color=auto'
alias grep='grep --color=auto'
PS1='[\\u@\\h \\W]\\$ '
`,

    '.bash_profile':
`#
# ~/.bash_profile
#

[[ -f ~/.bashrc ]] && . ~/.bashrc
`,
  },
};
