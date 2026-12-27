// Centralized project data registry for Projects listing and reusable detail pages
window.PORTFOLIO_PROJECTS = {
    "foodbridge": {
        slug: "foodbridge",
        accent: "emerald",
        previewImage: "/images/foodbridge-logo.jpg?v=2",
        previewAlt: "FoodBridge - Connecting Surplus Food with Those in Need",
        previewContain: true,
        title: "FoodBridge",
        subtitle: "Real-Time Surplus Food Redistribution Platform",
        status: "Completed",
        shortDescription:
            "A real-time food redistribution platform connecting surplus food donors with verified NGOs and receivers through geolocation-based discovery, freshness scoring, real-time communication and secure QR-based pickup verification.",
        primaryTech: ["React.js", "TypeScript", "Flask", "MySQL", "Socket.IO"],
        githubUrl: "https://github.com/Sathiyarajan-k/FoodBridge_Final_Deployment",
        demoUrl: "https://food-bridge-sage.vercel.app/",
        techStack: {
            "Frontend": [
                { name: "React 18", icon: "devicon-react-original colored" },
                { name: "TypeScript", icon: "devicon-typescript-plain colored" },
                { name: "Vite", icon: "devicon-vitejs-plain colored" },
                { name: "Tailwind CSS", icon: "devicon-tailwindcss-original colored" },
                { name: "React Router", icon: "fas fa-route" },
                { name: "Axios", icon: "fas fa-exchange-alt" },
                { name: "Framer Motion", icon: "fas fa-film" }
            ],
            "Backend": [
                { name: "Python", icon: "devicon-python-plain colored" },
                { name: "Flask", icon: "devicon-flask-original" },
                { name: "Flask REST APIs", icon: "fas fa-server" },
                { name: "SQLAlchemy", icon: "devicon-sqlalchemy-plain" },
                { name: "Flask-SocketIO", icon: "fas fa-plug" }
            ],
            "Database": [
                { name: "MySQL", icon: "devicon-mysql-plain colored", detail: "Primary relational database option." },
                { name: "PostgreSQL", icon: "devicon-postgresql-plain colored", detail: "Supported relational database alternative." },
                { name: "SQLite", icon: "devicon-sqlite-plain colored", detail: "Local development database configuration." }
            ],
            "Authentication & Security": [
                { name: "Flask-JWT-Extended", icon: "fas fa-key" },
                { name: "bcrypt", icon: "fas fa-lock" },
                { name: "Role-Based Access Control", icon: "fas fa-user-shield" }
            ],
            "Mapping & Communication": [
                { name: "Leaflet", icon: "fas fa-map-marked-alt" },
                { name: "OpenStreetMap", icon: "fas fa-map" },
                { name: "Nominatim", icon: "fas fa-search-location" },
                { name: "OSRM", icon: "fas fa-directions" },
                { name: "Socket.IO", icon: "devicon-socketio-original" },
                { name: "WebRTC", icon: "fas fa-phone-volume" }
            ],
            "Other Tools": [
                { name: "ReportLab", icon: "fas fa-file-pdf" },
                { name: "OpenPyXL", icon: "fas fa-file-excel" },
                { name: "Flask-Mail", icon: "fas fa-envelope" }
            ]
        },
        workflowDescription:
            "FoodBridge coordinates donors, verified NGOs/receivers, and administrators through JWT-secured REST APIs, rule-based freshness scoring, geospatial discovery, real-time Socket.IO events, and single-use QR pickup verification.",
        workflowSteps: [
            {
                title: "User Authentication",
                description: "Users register and authenticate through JWT-based authentication with role-based access for donors, receivers and administrators."
            },
            {
                title: "Verification",
                description: "Verification workflows support organizational identity and trust checks, with administrator review."
            },
            {
                title: "Food Donation",
                description: "Donors create food donation listings with relevant information and availability."
            },
            {
                title: "Freshness Scoring & Matching",
                description: "Rule-based freshness scoring and donor-receiver matching help identify suitable donation allocations."
            },
            {
                title: "Location-Based Discovery",
                description: "Interactive maps use OpenStreetMap, Leaflet and geolocation services to support nearby pickup discovery and routing."
            },
            {
                title: "Real-Time Communication",
                description: "Socket.IO provides real-time notifications, dashboard updates and chat functionality."
            },
            {
                title: "Secure Pickup Verification",
                description: "Single-use QR tokens support pickup verification and prevent token reuse."
            },
            {
                title: "Completion & Reporting",
                description: "The system supports completion certificates and reports."
            }
        ],
        keyFeatures: [
            {
                icon: "fas fa-users-cog",
                title: "Role-Based Portals",
                description: "Dedicated Donor, Receiver and Admin portals with role-based access control."
            },
            {
                icon: "fas fa-envelope-open-text",
                title: "Email Verification & Password Reset",
                description: "Account verification and password recovery workflows powered by Flask-Mail."
            },
            {
                icon: "fas fa-shield-alt",
                title: "Organization Verification",
                description: "Structured organizational identity and trust checks with administrator review."
            },
            {
                icon: "fas fa-leaf",
                title: "Food Freshness Scoring",
                description: "Rule-based freshness scoring to prioritize timely food redistribution."
            },
            {
                icon: "fas fa-hands-helping",
                title: "Automated Donor-Receiver Matching",
                description: "Matches surplus food listings with suitable verified receivers."
            },
            {
                icon: "fas fa-map-marked-alt",
                title: "Interactive Geolocation Maps",
                description: "Leaflet and OpenStreetMap integration for nearby donation discovery."
            },
            {
                icon: "fas fa-route",
                title: "Pickup Route Visualization",
                description: "Routing support via OSRM and Nominatim geolocation services."
            },
            {
                icon: "fas fa-comments",
                title: "Real-Time Notifications & Messaging",
                description: "Live dashboard updates, alerts and chat via Socket.IO."
            },
            {
                icon: "fas fa-phone-alt",
                title: "WebRTC Audio Calling",
                description: "Direct browser-based audio communication for pickup coordination."
            },
            {
                icon: "fas fa-qrcode",
                title: "Single-Use QR Pickup Verification",
                description: "One-time QR tokens verify handoffs and prevent token reuse."
            },
            {
                icon: "fas fa-file-pdf",
                title: "PDF Completion Certificates",
                description: "Automated PDF completion certificates generated with ReportLab."
            },
            {
                icon: "fas fa-chart-bar",
                title: "Administrative Reports & Analytics",
                description: "Operational reporting and spreadsheet exports supported via OpenPyXL."
            }
        ],
        applications: [
            {
                icon: "fas fa-utensils",
                title: "Surplus Food Redistribution",
                audience: "Food donors & community networks",
                description: "Redistribute excess prepared or packaged food before spoilage."
            },
            {
                icon: "fas fa-hands",
                title: "NGO & Shelter Coordination",
                audience: "Verified NGOs & shelters",
                description: "Coordinate verified pickup requests and real-time handoffs."
            },
            {
                icon: "fas fa-store",
                title: "Restaurant & Catering Donations",
                audience: "Restaurants, events & caterers",
                description: "Manage recurring or event-based surplus food donation listings."
            },
            {
                icon: "fas fa-map-pin",
                title: "Location-Based Pickup Coordination",
                audience: "Local volunteers & receivers",
                description: "Discover nearby donations and visualize pickup routes on interactive maps."
            },
            {
                icon: "fas fa-recycle",
                title: "Food Rescue & Waste Reduction",
                audience: "Sustainability initiatives",
                description: "Track completed rescues and generate verification reports."
            }
        ],
        projectInfo: [
            { label: "Collaboration", value: "Collaborative Team Project" },
            { label: "Status", value: "Completed" },
            { label: "Deployment", value: "Vercel Frontend + Flask API" }
        ]
    },
    "traffic-flow": {
        slug: "traffic-flow",
        accent: "blue",
        visualTheme: "traffic-flow",
        title: "Intelligent Traffic Flow Prediction & Dynamic Routing System",
        subtitle: "Graph-Based Traffic Intelligence & Route Optimization",
        status: "Completed Academic Mini Project",
        shortDescription:
            "An interactive traffic intelligence dashboard that models a city's road network using weighted graphs and implements shortest-path algorithms, congestion forecasting, incident tracking and dynamic route optimization.",
        primaryTech: ["HTML5", "CSS3", "JavaScript", "Dijkstra & A*", "Leaflet"],
        githubUrl: "https://github.com/Sathiyarajan-k/traffic-flow",
        demoUrl: null,
        techStack: {
            "Frontend": [
                { name: "HTML5", icon: "devicon-html5-plain colored" },
                { name: "CSS3", icon: "devicon-css3-plain colored" },
                { name: "JavaScript ES6+", icon: "devicon-javascript-plain colored" }
            ],
            "Algorithms & Data Structures": [
                { name: "Graph Representation", icon: "fas fa-project-diagram" },
                { name: "Adjacency Lists", icon: "fas fa-sitemap" },
                { name: "Custom Binary Heap Priority Queue", icon: "fas fa-layer-group" },
                { name: "Dijkstra's Algorithm", icon: "fas fa-route" },
                { name: "A* Search Algorithm", icon: "fas fa-compass" },
                { name: "Haversine Distance Formula", icon: "fas fa-globe" }
            ],
            "Visualization & External Services": [
                { name: "Leaflet.js", icon: "fas fa-map-marked-alt" },
                { name: "OpenStreetMap", icon: "fas fa-map" },
                { name: "Chart.js", icon: "fas fa-chart-line" },
                { name: "OSRM API", icon: "fas fa-directions" }
            ],
            "Architecture Variants": [
                { name: "Client-Side JavaScript (Current)", icon: "devicon-javascript-plain colored", detail: "GitHub Pages-compatible version executing routing calculations, graph updates and forecasts in browser JS." },
                { name: "Python Flask (Original)", icon: "devicon-flask-original", detail: "Original backend implementation used Flask for routing and API endpoints." }
            ]
        },
        workflowDescription:
            "The GitHub Pages-compatible version executes weighted graph routing, binary heap priority-queue updates, incident weight adjustments, and simulated congestion forecasts directly in client-side JavaScript (whereas the original implementation used Python Flask for routing and APIs).",
        workflowSteps: [
            {
                title: "Road Network Representation",
                description: "Represent road intersections as graph vertices and streets as weighted edges."
            },
            {
                title: "Priority Queue",
                description: "Use a custom binary heap priority queue to efficiently select the next candidate node."
            },
            {
                title: "Dijkstra Algorithm",
                description: "Compute shortest paths using configurable distance, time or fuel-based weights."
            },
            {
                title: "A* Search",
                description: "Use geographical heuristics based on the Haversine formula to guide route exploration."
            },
            {
                title: "Interactive Map",
                description: "Visualize road intersections and congestion overlays using Leaflet and OpenStreetMap."
            },
            {
                title: "Route Geometry",
                description: "Use OSRM to retrieve real-world road route geometries."
            },
            {
                title: "Dynamic Incident Handling",
                description: "Report disruptions and adjust relevant graph weights to influence route selection."
            },
            {
                title: "Traffic Forecasting",
                description: "Display simulated congestion forecasts using time-based regression curves and charts."
            },
            {
                title: "Performance Analytics",
                description: "Compare algorithm execution and priority queue iteration metrics."
            }
        ],
        keyFeatures: [
            {
                icon: "fas fa-project-diagram",
                title: "Weighted Adjacency-List Graph",
                description: "Models intersections and street segments as weighted graph edges."
            },
            {
                icon: "fas fa-layer-group",
                title: "Custom Binary Heap Priority Queue",
                description: "Efficiently extracts minimum-cost nodes during pathfinding."
            },
            {
                icon: "fas fa-route",
                title: "Dijkstra Shortest-Path Solver",
                description: "Computes optimal paths across distance, time or fuel-based weights."
            },
            {
                icon: "fas fa-compass",
                title: "A* Heuristic Pathfinding",
                description: "Guides exploration using Haversine geographical distance heuristics."
            },
            {
                icon: "fas fa-sliders-h",
                title: "Multi-Metric Optimization",
                description: "Switch between distance, travel time and fuel-based route weights."
            },
            {
                icon: "fas fa-map-marked-alt",
                title: "Interactive Traffic Network Map",
                description: "Leaflet and OpenStreetMap visualization of nodes and corridors."
            },
            {
                icon: "fas fa-traffic-light",
                title: "Congestion Visualization",
                description: "Color-coded congestion overlays across road network segments."
            },
            {
                icon: "fas fa-directions",
                title: "OSRM Route Geometry Integration",
                description: "Overlays real-world road geometries onto computed graph paths."
            },
            {
                icon: "fas fa-exclamation-triangle",
                title: "Dynamic Incident Reporting",
                description: "Adjusts edge weights dynamically when road incidents are reported."
            },
            {
                icon: "fas fa-chart-line",
                title: "Traffic Forecast Simulation",
                description: "Time-based regression curves rendered with Chart.js."
            },
            {
                icon: "fas fa-tachometer-alt",
                title: "Algorithm Performance Comparison",
                description: "Compares execution and priority queue iteration metrics between Dijkstra and A*."
            },
            {
                icon: "fas fa-chart-pie",
                title: "Analytics Dashboard",
                description: "Interactive charts and metrics summarizing simulated network state."
            }
        ],
        applications: [
            {
                icon: "fas fa-city",
                title: "Understanding Urban Traffic Networks",
                audience: "Students & researchers",
                description: "Visualize how intersections and street weights form an urban routing graph."
            },
            {
                icon: "fas fa-code-branch",
                title: "Exploring Shortest-Path Algorithms",
                audience: "Computer science learners",
                description: "Inspect Dijkstra and A* behavior side by side on real geographical coordinates."
            },
            {
                icon: "fas fa-balance-scale",
                title: "Comparing Route Optimization Strategies",
                audience: "Algorithm & mapping enthusiasts",
                description: "Evaluate how distance, time and fuel weights change path selection."
            },
            {
                icon: "fas fa-road",
                title: "Studying Incident Impact on Routing",
                audience: "Traffic simulation learners",
                description: "Observe dynamic rerouting when road disruptions alter edge weights."
            },
            {
                icon: "fas fa-graduation-cap",
                title: "Practical Graph Algorithm Applications",
                audience: "Data Structures coursework",
                description: "Connect adjacency lists and binary heaps to interactive map interfaces."
            }
        ],
        projectInfo: [
            { label: "Course", value: "23CSR201 – Data Structures" },
            { label: "Institution", value: "Karpagam College of Engineering" },
            { label: "Date", value: "April 2026" },
            { label: "Team Members", value: "Pragadheeshwar D, Sathiyarajan K, Sriram G S, Subash R" }
        ]
    },
    "lifi": {
        slug: "lifi",
        accent: "violet",
        visualTheme: "lifi",
        title: "LiFi Communication System",
        subtitle: "Optical Wireless Data Transmission Using Arduino",
        status: "Completed",
        shortDescription:
            "A hardware-software demonstration of optical wireless communication that transmits text through LED light pulses and detects the transmitted signals using an LDR sensor, reconstructing the original message through the Arduino Serial Monitor.",
        primaryTech: ["C++", "Arduino UNO", "LED", "LDR", "Embedded Systems"],
        githubUrl: "https://github.com/Sathiyarajan-k/lifi",
        demoUrl: "https://cibi-k.github.io/LiFi/",
        techStack: {
            "Programming": [
                { name: "C++", icon: "devicon-cplusplus-plain colored" }
            ],
            "Microcontroller": [
                { name: "Arduino UNO", icon: "devicon-arduino-plain colored" }
            ],
            "Hardware Components": [
                { name: "LED Transmitter", icon: "fas fa-lightbulb" },
                { name: "LDR Sensor Receiver", icon: "fas fa-sun" },
                { name: "Resistors", icon: "fas fa-wave-square" },
                { name: "Breadboard", icon: "fas fa-microchip" },
                { name: "Jumper Wires", icon: "fas fa-plug" }
            ],
            "Development Environment": [
                { name: "Arduino IDE", icon: "devicon-arduino-plain colored" },
                { name: "Arduino Serial Monitor", icon: "fas fa-terminal" }
            ]
        },
        workflowDescription:
            "The system encodes text characters into 8-bit binary sequences, modulates an LED transmitter using visible light pulses, and samples an LDR receiver via Arduino analog threshold detection to reconstruct the original text in the Serial Monitor.",
        workflowSteps: [
            {
                title: "Message Input",
                description: "A text message is entered through the Arduino Serial Monitor."
            },
            {
                title: "Binary Encoding",
                description: "Each character is represented using its 8-bit binary representation."
            },
            {
                title: "Light Modulation",
                description: "The Arduino controls the LED to represent binary values through light intensity changes."
            },
            {
                title: "Optical Transmission",
                description: "The LED transmits the encoded data through visible light."
            },
            {
                title: "Optical Reception",
                description: "The LDR sensor detects the light intensity changes."
            },
            {
                title: "Signal Processing",
                description: "The Arduino reads the sensor values and determines the received binary bits using a threshold-based approach and stable readings."
            },
            {
                title: "Character Reconstruction",
                description: "The received bits are reconstructed into characters."
            },
            {
                title: "Output",
                description: "The reconstructed text is displayed in the Arduino Serial Monitor."
            }
        ],
        keyFeatures: [
            {
                icon: "fas fa-lightbulb",
                title: "Visible Light Text Transmission",
                description: "Transmits text messages optically using modulated LED pulses."
            },
            {
                icon: "fas fa-binary",
                title: "Binary Character Encoding",
                description: "Converts each input character into its 8-bit binary representation."
            },
            {
                icon: "fas fa-broadcast-tower",
                title: "LED-Based Optical Transmitter",
                description: "Drives light intensity changes directly from Arduino UNO digital output."
            },
            {
                icon: "fas fa-eye",
                title: "LDR-Based Optical Receiver",
                description: "Captures incoming light variations using a photoresistor sensor circuit."
            },
            {
                icon: "fas fa-microchip",
                title: "Arduino Signal Processing",
                description: "Threshold-based sampling stabilizes binary bit detection."
            },
            {
                icon: "fas fa-terminal",
                title: "Serial Monitor I/O",
                description: "Accepts input text and displays reconstructed characters in the Serial Monitor."
            },
            {
                icon: "fas fa-wifi",
                title: "Optical Wireless Demonstration",
                description: "Demonstrates wireless data transfer without radio-frequency hardware."
            }
        ],
        applications: [
            {
                icon: "fas fa-book-open",
                title: "Learning Optical Wireless Communication",
                audience: "Engineering students",
                description: "Hands-on introduction to visible light communication principles."
            },
            {
                icon: "fas fa-code",
                title: "Understanding Binary Data Transmission",
                audience: "Computing & physics learners",
                description: "Observe how 8-bit ASCII characters map to physical signal modulation."
            },
            {
                icon: "fas fa-lightbulb",
                title: "Demonstrating LED-Based Communication",
                audience: "Academic lab demonstrations",
                description: "Illustrate simple optical transmitter and sensor-based receiver circuits."
            },
            {
                icon: "fas fa-cogs",
                title: "Embedded Hardware-Software Interaction",
                audience: "Embedded systems beginners",
                description: "Combine C++ microcontroller firmware with breadboard sensor circuits."
            }
        ],
        advantagesLimitations: {
            advantages: [
                "Does not rely on radio-frequency communication for the demonstration.",
                "Demonstrates optical data transmission.",
                "Provides a practical embedded systems learning experience."
            ],
            limitations: [
                "Requires suitable optical alignment.",
                "Ambient light can affect sensor readings.",
                "Communication range is limited."
            ]
        },
        projectInfo: [
            { label: "Course", value: "23SPH124 – Physics for Computing Engineers" },
            { label: "Status", value: "Completed" },
            { label: "Hardware", value: "Arduino UNO, LED & LDR Circuit" }
        ]
    },
    "festraa": {
        slug: "festraa",
        accent: "emerald",
        title: "Festraa",
        subtitle: "Event Booking & Management Platform",
        status: null,
        previewImage: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=800&auto=format&fit=crop",
        previewAlt: "Festraa Event Booking & Management Platform",
        shortDescription:
            "A responsive event booking platform that simplifies discovering, booking and managing public events and private arrangements.",
        overviewDescription:
            "Festraa is a modern, responsive event booking website developed as a Web Technology Mini Project. It provides a platform for discovering public events, arranging private celebrations, managing bookings and accessing personalized user profiles.",
        primaryTech: ["HTML5", "CSS3", "JavaScript (ES6+)", "localStorage"],
        githubUrl: "https://github.com/Sathiyarajan-k/festraa",
        demoUrl: "https://sathiyarajan-k.github.io/festraa/",
        projectInfo: [
            { label: "Project Type", value: "Academic Web Technology Mini Project" },
            { label: "Course", value: "23ITR202 – Web Technology" },
            { label: "Institution", value: "Karpagam College of Engineering" },
            { label: "Date", value: "April 2026" },
            { label: "Team Project", value: "Team Festraa" }
        ],
        techStack: {
            "Frontend": [
                { name: "HTML5", icon: "devicon-html5-plain colored", detail: "Semantic page structure." },
                { name: "CSS3", icon: "devicon-css3-plain colored", detail: "Responsive styling, animations, CSS variables and layouts." },
                { name: "JavaScript (ES6+)", icon: "devicon-javascript-plain colored", detail: "Application logic, interactions, form validation and SPA navigation." }
            ],
            "Data Persistence": [
                { name: "Browser localStorage API", icon: "fas fa-database", detail: "Client-side storage of user information and booking records." }
            ],
            "Typography": [
                { name: "Playfair Display", icon: "fas fa-font" },
                { name: "DM Sans", icon: "fas fa-font" }
            ]
        },
        workflowDescription:
            "Festraa runs as a client-side single-page experience where user authentication, event discovery, booking modals, confirmation notifications, and persistent history are coordinated through JavaScript and browser localStorage.",
        workflowSteps: [
            {
                title: "Event Discovery",
                description: "Users explore public events such as concerts, technical fests and cultural shows, as well as private arrangements."
            },
            {
                title: "User Authentication",
                description: "Users can register, log in and log out. Authentication-related interface states are managed using JavaScript."
            },
            {
                title: "Event Booking",
                description: "Users select public or private event categories and interact with a dynamic booking modal."
            },
            {
                title: "Private Service Selection",
                description: "Private event bookings support optional services: Food, Resort, and Organiser."
            },
            {
                title: "Booking Confirmation",
                description: "After booking, users receive an animated confirmation notification."
            },
            {
                title: "Profile & Booking History",
                description: "Users can access their profile information, membership details and previously recorded bookings."
            },
            {
                title: "Data Persistence",
                description: "Booking and user data are stored in browser localStorage, allowing records to persist across page reloads in the same browser."
            }
        ],
        architectureDiagram: null,
        keyFeatures: [
            {
                icon: "fas fa-ticket-alt",
                title: "Public Event Discovery",
                description: "Browse concerts, technical festivals and cultural events."
            },
            {
                icon: "fas fa-glass-cheers",
                title: "Private Event Arrangements",
                description: "Explore booking options for weddings, family gatherings and corporate dinners."
            },
            {
                icon: "fas fa-user-shield",
                title: "User Registration & Login",
                description: "Registration, login, logout and authentication-related UI state management."
            },
            {
                icon: "fas fa-calendar-check",
                title: "Dynamic Booking Modal",
                description: "Interactive event selection with dropdowns, date and guest inputs."
            },
            {
                icon: "fas fa-concierge-bell",
                title: "Additional Service Selection",
                description: "Optional food, resort and event organiser services for private arrangements."
            },
            {
                icon: "fas fa-bell",
                title: "Booking Confirmation",
                description: "Animated notifications after successful booking actions."
            },
            {
                icon: "fas fa-id-card",
                title: "User Profile",
                description: "View personal details and membership information."
            },
            {
                icon: "fas fa-history",
                title: "Booking History",
                description: "Access previously confirmed booking records."
            },
            {
                icon: "fas fa-mobile-alt",
                title: "Responsive Interface",
                description: "Mobile-first layouts for desktop, tablet and mobile."
            },
            {
                icon: "fas fa-exchange-alt",
                title: "SPA Navigation",
                description: "JavaScript-based page switching within a single HTML document."
            }
        ],
        applications: [
            {
                icon: "fas fa-music",
                title: "Discovering & Booking Public Events",
                audience: "Individuals looking for public events",
                description: "Browse and book concerts, technical festivals, and cultural shows in one place."
            },
            {
                icon: "fas fa-heart",
                title: "Weddings & Private Celebrations",
                audience: "Families planning private celebrations",
                description: "Plan weddings and private milestones with optional food, resort, and organiser services."
            },
            {
                icon: "fas fa-users",
                title: "Family Gatherings",
                audience: "Families planning private celebrations",
                description: "Arrange family get-togethers with customized guest counts, dates, and event preferences."
            },
            {
                icon: "fas fa-briefcase",
                title: "Corporate Dinners",
                audience: "People organizing corporate gatherings",
                description: "Organize corporate dinners and formal team gatherings with structured booking details."
            },
            {
                icon: "fas fa-clipboard-list",
                title: "Managing Personal Booking Records",
                audience: "Registered Festraa users",
                description: "Track confirmed bookings and membership profile details stored locally across reloads."
            }
        ]
    }
};
