import { Briefcase, Home, UserCheck } from 'lucide-react';

export const ROUTE_PREFIX = '/pages';

export const NAV_LINKS = [
  { label: 'Home', href: `${ROUTE_PREFIX}/homepage` },
  { label: 'For Businesses', href: `${ROUTE_PREFIX}/business` },
  { label: 'For Homes', href: `${ROUTE_PREFIX}/homes` },
  { label: 'For People', href: `${ROUTE_PREFIX}/people` },
  { label: 'Products', href: `${ROUTE_PREFIX}/products` },
];

export type SolutionPillar = 'All' | 'Smart for Business' | 'Smart for Home' | 'Smart for People';

export interface SmartSetSolution {
  id: string;
  name: string;
  pillar: Exclude<SolutionPillar, 'All'>;
  routeHref: string;
  domainTag: string;
  deliveryScope: string;
  slaTarget: string;
  summary: string;
  architecturalHighlight: string;
  coreProtocols: string;
  deploymentTimeline: string;
  targetEnvironment: string;
  keyOutcomes: Array<{
    metric: string;
    label: string;
  }>;
}

export interface HardwareProduct {
  id: string;
  name: string;
  category: string;
  price: string;
  priceNum: number;
  availability: string;
  description: string;
  specs: string;
  image: string;
  alt: string;
}

export const SERVICES = [
  {
    id: 'business',
    title: 'Smart for Business',
    description: 'Optimize efficiency, enterprise security, and workspace automation.',
    features: [
      'Commercial Automation & Lighting',
      'Enterprise Network Infrastructure',
      'Smart Security & Access Control',
    ],
    icon: Briefcase,
    imageUrl: '/images/boardroom.jpg',
  },
  {
    id: 'home',
    title: 'Smart for Home',
    description: 'Transform your living space with seamless, intelligent integration.',
    features: [
      'Smart Home Ecosystems',
      'Climate & Energy Management',
      'Home Theater & Audio Systems',
    ],
    icon: Home,
    imageUrl: '/images/residence.jpg',
  },
  {
    id: 'people',
    title: 'Smart for People',
    description: 'Personal technology tailored to wellness, productivity, and modern lifestyles.',
    features: [
      'Personal Cybersecurity setups',
      'Biometric & Health Integrations',
      'Assisted Living Automation',
    ],
    icon: UserCheck,
    imageUrl: '/images/people-workspace.jpg',
  },
];

export const HARDWARE_PRODUCTS: HardwareProduct[] = [
  {
    id: 'smartset-hub-pro',
    name: 'SmartSet Hub Pro',
    category: 'Core Infrastructure',
    price: '$399',
    priceNum: 399,
    availability: 'In Stock',
    description:
      'The central nervous system for your environment. Connects up to 200 IoT devices with zero-latency edge computing and local processing.',
    specs: '200+ Devices · Dual 2.5GbE · Thread / Matter / Zigbee · Local Edge Engine',
    image: '/images/product-hub-pro.jpg',
    alt: 'SmartSet Hub Pro central edge automation controller on travertine stone',
  },
  {
    id: 'omnicam-4k-matrix',
    name: 'OmniCam 4K Matrix',
    category: 'Surveillance',
    price: '$249',
    priceNum: 249,
    availability: 'In Stock',
    description:
      'Ultra-HD perimeter security with AI-driven object detection, night vision capabilities, and encrypted backup.',
    specs: '4K HDR Sensor · PoE+ · On-Device Object Detection · Encrypted NVR Sync',
    image: '/images/product-security-kit.jpg',
    alt: 'OmniCam 4K Matrix matte aluminum security camera on pale limestone',
  },
  {
    id: 'climatenode',
    name: 'ClimateNode',
    category: 'Environment',
    price: '$199',
    priceNum: 199,
    availability: 'In Stock',
    description:
      'An adaptive smart thermostat that learns your thermal preferences and detects room occupancy to drastically reduce HVAC energy waste.',
    specs: 'mmWave Occupancy · CO2 & Humidity · Multi-Stage HVAC · BACnet & Matter',
    image: '/images/hardware-node.jpg',
    alt: 'ClimateNode intelligent environmental controller module on stone',
  },
  {
    id: 'secureaccess-biometrics',
    name: 'SecureAccess Biometrics',
    category: 'Access Control',
    price: '$299',
    priceNum: 299,
    availability: 'In Stock',
    description:
      'Military-grade smart lock featuring fingerprint recognition, dynamic PIN generation for guests, and remote mobile unlocking.',
    specs: '0.3s Biometric Sensor · Dynamic Guest PINs · NFC/BLE · Hardware Tamper Seal',
    image: '/images/product-security-kit.jpg',
    alt: 'SecureAccess Biometrics fingerprint smart door lock on limestone plinth',
  },
];

export const SMARTSET_SOLUTIONS: SmartSetSolution[] = [
  {
    id: 'commercial-automation-lighting',
    name: 'Commercial Automation & Lighting',
    pillar: 'Smart for Business',
    routeHref: `${ROUTE_PREFIX}/business`,
    domainTag: 'Workspace Control',
    deliveryScope: 'On-Site · Remote',
    slaTarget: '99.9% Uptime',
    summary:
      'Optimize efficiency with automated circadian lighting scenes, daylight harvesting, and occupancy scheduling across commercial offices and studios.',
    architecturalHighlight:
      'DALI-2 and KNX lighting buses bridged onto deterministic IP backbones with millisecond scene recall.',
    coreProtocols: 'DALI-2 · KNX · BACnet/IP · PoE++',
    deploymentTimeline: '2 – 4 Weeks',
    targetEnvironment: 'Corporate Offices · Clinics · Hospitality Suites',
    keyOutcomes: [
      { metric: '-30%', label: 'Average Energy Cost' },
      { metric: '< 15ms', label: 'Scene Trigger Latency' },
      { metric: 'Zero', label: 'Manual End-of-Day Checks' },
    ],
  },
  {
    id: 'enterprise-network-infrastructure',
    name: 'Enterprise Network Infrastructure',
    pillar: 'Smart for Business',
    routeHref: `${ROUTE_PREFIX}/business`,
    domainTag: 'Core Connectivity',
    deliveryScope: 'On-Site · Global',
    slaTarget: '99.9% Uptime',
    summary:
      'Robust, high-speed networking solutions that eliminate dead zones and ensure zero-latency data transfers across your entire corporate campus.',
    architecturalHighlight:
      'Segmented VLAN fabrics separating executive devices, AV media, guest traffic, and building sensors.',
    coreProtocols: '10GbE Fiber · Wi-Fi 7 · 802.1X · SD-WAN',
    deploymentTimeline: '1 – 3 Weeks',
    targetEnvironment: 'Multi-Floor Offices · Campuses · Hybrid Studios',
    keyOutcomes: [
      { metric: '10 Gbps', label: 'Backbone Throughput' },
      { metric: '0%', label: 'Dead-Zone Coverage Gaps' },
      { metric: '99.9%', label: 'Network Uptime SLA' },
    ],
  },
  {
    id: 'smart-security-access-control',
    name: 'Zero-Trust Security & Access Control',
    pillar: 'Smart for Business',
    routeHref: `${ROUTE_PREFIX}/business`,
    domainTag: 'Zero-Trust Physical',
    deliveryScope: 'On-Site · Remote',
    slaTarget: '24/7 Monitored',
    summary:
      'Biometric entry points, AI-driven surveillance, and encrypted data environments designed to protect your physical and digital assets.',
    architecturalHighlight:
      'Hardware-attested reader controllers synchronized with identity directories and audit logs.',
    coreProtocols: 'OSDP v2 · NFC/BLE · RTSP/TLS · Zero-Trust IAM',
    deploymentTimeline: '2 – 3 Weeks',
    targetEnvironment: 'Server Rooms · Executive Suites · Retail Hubs',
    keyOutcomes: [
      { metric: '0.3s', label: 'Biometric Door Unlock' },
      { metric: '100%', label: 'Encrypted Video Storage' },
      { metric: '24/7', label: 'Proactive Monitoring' },
    ],
  },
  {
    id: 'intelligent-boardrooms',
    name: 'Intelligent Boardrooms',
    pillar: 'Smart for Business',
    routeHref: `${ROUTE_PREFIX}/business`,
    domainTag: 'AV & Acoustics',
    deliveryScope: 'On-Site Integration',
    slaTarget: 'One-Touch Join',
    summary:
      'One-touch conferencing systems, automated acoustics, and smart glass privacy integrations that make remote collaboration seamless.',
    architecturalHighlight:
      'Single wall/table touch console automating room acoustics, camera framing, and display routing.',
    coreProtocols: 'Dante Audio · USB-C Alt Mode · HDMI 2.1 · SIP/WebRTC',
    deploymentTimeline: '1 – 2 Weeks',
    targetEnvironment: 'Executive Boardrooms · Briefing Centers · Studios',
    keyOutcomes: [
      { metric: '1 Tap', label: 'Meeting & Privacy Prep' },
      { metric: '-18 dB', label: 'Ambient Noise Floor' },
      { metric: 'Zero', label: 'Adapter & Cable Clutter' },
    ],
  },
  {
    id: 'commercial-climate-energy',
    name: 'Climate & Energy Automation',
    pillar: 'Smart for Business',
    routeHref: `${ROUTE_PREFIX}/business`,
    domainTag: 'Predictive HVAC',
    deliveryScope: 'On-Site · Remote',
    slaTarget: '30% Avg Savings',
    summary:
      'Predictive HVAC and lighting systems that adjust based on office occupancy, radically reducing overhead energy costs and carbon footprint.',
    architecturalHighlight:
      'Closed-loop CO2, humidity, and thermal telemetry adjusting airflow before peak tariff windows.',
    coreProtocols: 'BACnet · Modbus TCP · Zigbee/Thread · OpenADR',
    deploymentTimeline: '2 – 4 Weeks',
    targetEnvironment: 'Commercial Buildings · Medical Offices · Co-Working',
    keyOutcomes: [
      { metric: '30%', label: 'Avg Energy Cost Cut' },
      { metric: '±0.5°C', label: 'Zone Thermal Stability' },
      { metric: '24/7', label: 'Remote Diagnostics' },
    ],
  },
  {
    id: 'unified-smart-home',
    name: 'Centralized Smart Home Ecosystems',
    pillar: 'Smart for Home',
    routeHref: `${ROUTE_PREFIX}/homes`,
    domainTag: 'Centralized Control',
    deliveryScope: 'On-Site · Remote',
    slaTarget: 'Local-First Hub',
    summary:
      'Control your entire home from a single, intuitive dashboard. Seamlessly link lighting, shades, media, and security into one cohesive experience.',
    architecturalHighlight:
      'Local-first SmartSet Hub Pro controllers ensuring full home responsiveness even when external ISP drops.',
    coreProtocols: 'Matter · Thread · Lutron ClearConnect · Apple Home',
    deploymentTimeline: '2 – 5 Weeks',
    targetEnvironment: 'Custom Residences · Townhomes · Penthouses',
    keyOutcomes: [
      { metric: '1 App', label: 'Lighting, Shades & Media' },
      { metric: '100%', label: 'Offline Local Execution' },
      { metric: '< 20ms', label: 'Keypad Response' },
    ],
  },
  {
    id: 'residential-climate-shading',
    name: 'Climate & Energy Management',
    pillar: 'Smart for Home',
    routeHref: `${ROUTE_PREFIX}/homes`,
    domainTag: 'Thermal & Solar',
    deliveryScope: 'On-Site Integration',
    slaTarget: 'Zone Balanced',
    summary:
      'Smart thermostats and automated shading that learn your routines, optimizing comfort while drastically reducing your monthly energy footprint.',
    architecturalHighlight:
      'Astronomical solar tracking paired with ClimateNode occupancy sensing across every zone.',
    coreProtocols: 'Matter · Lutron Sivoia · Modbus · Weather API',
    deploymentTimeline: '1 – 3 Weeks',
    targetEnvironment: 'Glass-Forward Homes · Urban Residences · Estates',
    keyOutcomes: [
      { metric: '-26%', label: 'Cooling Energy Usage' },
      { metric: '18 dBA', label: 'Ultra-Quiet Shade Motors' },
      { metric: 'Auto', label: 'UV Interior Protection' },
    ],
  },
  {
    id: 'home-theater-audio',
    name: 'Immersive Audio & Home Theater',
    pillar: 'Smart for Home',
    routeHref: `${ROUTE_PREFIX}/homes`,
    domainTag: 'Spatial Acoustics',
    deliveryScope: 'On-Site Integration',
    slaTarget: 'Reference Calibrated',
    summary:
      'High-fidelity multi-room audio and bespoke home theater designs. Experience cinematic sound and visuals without leaving your living room.',
    architecturalHighlight:
      'Laser-measured acoustic room correction paired with one-tap cinema lighting and projector masking.',
    coreProtocols: 'Dolby Atmos · AirPlay 2 · eARC · Dante / AES67',
    deploymentTimeline: '2 – 4 Weeks',
    targetEnvironment: 'Dedicated Screening Rooms · Living Pavilions · Patios',
    keyOutcomes: [
      { metric: '24-bit', label: 'Lossless Audio Routing' },
      { metric: '1 Tap', label: 'Cinema Scene Calibration' },
      { metric: 'Flush', label: 'Architectural Concealment' },
    ],
  },
  {
    id: 'intelligent-surveillance',
    name: 'Intelligent Surveillance',
    pillar: 'Smart for Home',
    routeHref: `${ROUTE_PREFIX}/homes`,
    domainTag: 'Private Security',
    deliveryScope: 'On-Site · Remote',
    slaTarget: 'Private NVR',
    summary:
      'Peace of mind with 4K perimeter cameras, smart locks, and instant mobile alerts. Know what is happening at your property from anywhere in the world.',
    architecturalHighlight:
      'OmniCam 4K Matrix & SecureAccess Biometrics delivering encrypted mobile alerts without public cloud leaks.',
    coreProtocols: 'PoE+ 4K · HomeKit Secure Video · WireGuard VPN',
    deploymentTimeline: '1 – 2 Weeks',
    targetEnvironment: 'Primary Residences · Entry Gates · Vacation Homes',
    keyOutcomes: [
      { metric: '4K HDR', label: 'Night Vision Clarity' },
      { metric: '0', label: 'Cloud Subscription Lock-In' },
      { metric: '< 1.5s', label: 'Mobile Alert Delivery' },
    ],
  },
  {
    id: 'personal-cybersecurity',
    name: 'Personal Cybersecurity',
    pillar: 'Smart for People',
    routeHref: `${ROUTE_PREFIX}/people`,
    domainTag: 'Digital Hardening',
    deliveryScope: 'Remote · On-Site',
    slaTarget: 'Zero-Trust Personal',
    summary:
      'Military-grade network protection for your home office. Secure your digital identity, encrypt communications, and stop breaches before they happen.',
    architecturalHighlight:
      'FIDO2 hardware key enrollment, DNS-level tracker blocking, and encrypted off-site recovery vaults.',
    coreProtocols: 'FIDO2 / WebAuthn · WireGuard · DoH · FileVault / BitLocker',
    deploymentTimeline: '2 – 5 Days',
    targetEnvironment: 'Executives · Remote Founders · Family Households',
    keyOutcomes: [
      { metric: 'FIDO2', label: 'Phishing-Resistant MFA' },
      { metric: '100%', label: 'Encrypted Device Backups' },
      { metric: '3-2-1', label: 'Verified Recovery Posture' },
    ],
  },
  {
    id: 'biometric-health-integrations',
    name: 'Wellness & Bio-Tracking',
    pillar: 'Smart for People',
    routeHref: `${ROUTE_PREFIX}/people`,
    domainTag: 'Biometric Sync',
    deliveryScope: 'Remote · On-Site',
    slaTarget: 'Circadian Synced',
    summary:
      'Integrate your wearable devices with your environment. Have your lighting and temperature automatically adjust based on sleep cycles and biometric data.',
    architecturalHighlight:
      'Privacy-preserving local bridges syncing wearable sleep states with warm-dim circadian fixtures.',
    coreProtocols: 'Apple HealthKit · BLE · Matter · IAQ PM2.5/CO2',
    deploymentTimeline: '3 – 7 Days',
    targetEnvironment: 'Primary Suites · Home Gyms · Recovery Spaces',
    keyOutcomes: [
      { metric: '2700K–5000K', label: 'Circadian Spectrum Tuning' },
      { metric: 'Live', label: 'CO2 & Particulate Control' },
      { metric: 'Local', label: 'Private Telemetry Storage' },
    ],
  },
  {
    id: 'assisted-living-automation',
    name: 'Assisted Living Automation',
    pillar: 'Smart for People',
    routeHref: `${ROUTE_PREFIX}/people`,
    domainTag: 'Independent Living',
    deliveryScope: 'On-Site · Remote',
    slaTarget: 'Camera-Free Safety',
    summary:
      'Empower elderly family members with discreet health monitoring, voice-activated assistance, and automated daily routines that foster independence and safety.',
    architecturalHighlight:
      'Privacy-first mmWave presence radar detects falls without placing cameras inside private rooms.',
    coreProtocols: '60GHz mmWave · Matter · Zigbee Shutoff · Encrypted Push',
    deploymentTimeline: '1 – 2 Weeks',
    targetEnvironment: 'Independent Senior Homes · Multi-Gen Suites',
    keyOutcomes: [
      { metric: 'Zero', label: 'Intrusive Indoor Cameras' },
      { metric: 'Auto', label: 'Night-Path Floor Lighting' },
      { metric: 'Instant', label: 'Caregiver Anomaly Alerts' },
    ],
  },
  {
    id: 'ergonomic-workspaces',
    name: 'Ergonomic Workspaces',
    pillar: 'Smart for People',
    routeHref: `${ROUTE_PREFIX}/people`,
    domainTag: 'Personal Office',
    deliveryScope: 'On-Site · Remote',
    slaTarget: 'Peak Focus',
    summary:
      'Custom-built personal office environments featuring automated standing desks, circadian lighting, and ultra-wide seamless display integrations.',
    architecturalHighlight:
      'Single-cable Thunderbolt dock topology paired with posture reminders and focus-scene acoustic control.',
    coreProtocols: 'Thunderbolt 5 · Matter · DALI-2 Task · WireGuard',
    deploymentTimeline: '3 – 7 Days',
    targetEnvironment: 'Executive Home Offices · Creator Studios',
    keyOutcomes: [
      { metric: '1 Cable', label: 'Desk Power & Dual-Display' },
      { metric: 'Circadian', label: 'Eye-Strain Reduction' },
      { metric: 'Zero', label: 'Desktop Cable Clutter' },
    ],
  },
];

export interface ArchitectureLayer {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  metricValue: string;
  metricLabel: string;
  explanation: string;
  technicalNote: string;
}

export const ARCHITECTURE_LAYERS: ArchitectureLayer[] = [
  {
    id: 'network-fabric',
    index: '01',
    title: 'Zero-Latency Network Fabric',
    subtitle: 'Segmented Multi-Gigabit Core',
    metricValue: '< 2ms',
    metricLabel: 'Internal Switching Latency',
    explanation:
      'Every reliable automation framework starts with deterministic networking. We separate corporate/personal workstations, AV streams, security cameras, and IoT sensors into isolated VLANs.',
    technicalNote:
      'Eliminates wireless congestion and prevents smart sensors from ever reaching sensitive financial or business endpoints.',
  },
  {
    id: 'zero-trust-security',
    index: '02',
    title: 'Zero-Trust Access & Surveillance',
    subtitle: 'Local NVR & Biometric Identity',
    metricValue: '100%',
    metricLabel: 'On-Premise Encrypted Retention',
    explanation:
      'Physical door controllers, 4K low-light cameras, and personal workstations enforce hardware-backed authentication with encrypted local storage instead of fragile public clouds.',
    technicalNote:
      'Supports remote WireGuard inspection anywhere in the world without exposing open ports on your firewall.',
  },
  {
    id: 'predictive-climate',
    index: '03',
    title: 'Predictive Climate & Lighting',
    subtitle: 'Occupancy & Solar Telemetry',
    metricValue: '30%',
    metricLabel: 'Average Energy Overhead Saved',
    explanation:
      'Motorized shading, tunable circadian LEDs, and multi-zone HVAC respond automatically to occupancy radar, CO2 levels, and solar angles throughout the day.',
    technicalNote:
      'Lowers commercial and residential utility demand while keeping rooms comfortable before anyone enters.',
  },
  {
    id: 'unified-control',
    index: '04',
    title: 'Local-First Unified Control',
    subtitle: 'SmartSet Hub Pro Edge Execution',
    metricValue: '99.9%',
    metricLabel: 'Verified System Availability',
    explanation:
      'All scenes, boardroom presets, and assisted-living safety rules execute directly on SmartSet Hub Pro controllers—guaranteeing instant response even during ISP outages.',
    technicalNote:
      'Clean mobile and wall-panel dashboards expose only intentional everyday controls rather than cluttered engineering menus.',
  },
];

export interface ImpactSuite {
  id: string;
  label: string;
  methodologyNote: string;
  metrics: Array<{
    metricName: string;
    unit: string;
    beforeScore: number;
    afterScore: number;
    improvementNote: string;
  }>;
}

export const IMPACT_SUITES: ImpactSuite[] = [
  {
    id: 'commercial',
    label: 'Commercial Operations',
    methodologyNote:
      'Measured across multi-room office deployments comparing legacy setups vs. integrated frameworks (90-day post-commissioning audit).',
    metrics: [
      {
        metricName: 'Boardroom Meeting Start Success',
        unit: '% First-Try Join',
        beforeScore: 64,
        afterScore: 99,
        improvementNote: '+35 pts',
      },
      {
        metricName: 'Wi-Fi 7 Floorplan Coverage',
        unit: '% Signal >= -65 dBm',
        beforeScore: 71,
        afterScore: 100,
        improvementNote: 'Zero dead zones',
      },
      {
        metricName: 'Automated Energy Efficiency',
        unit: '% Off-Hours Reduction',
        beforeScore: 48,
        afterScore: 78,
        improvementNote: '-30% energy cost',
      },
    ],
  },
  {
    id: 'residential',
    label: 'Residential Living',
    methodologyNote:
      'Measured across connected residences unifying Matter/Thread lighting, motorized shading, and thermal zoning.',
    metrics: [
      {
        metricName: 'Local Control Responsiveness',
        unit: '% Under 25ms',
        beforeScore: 55,
        afterScore: 98,
        improvementNote: 'Hub Pro local',
      },
      {
        metricName: 'Solar Heat-Gain Mitigation',
        unit: '% Peak Thermal Block',
        beforeScore: 42,
        afterScore: 86,
        improvementNote: 'Auto shading',
      },
      {
        metricName: 'Unified App Consolidation',
        unit: '% Single-Pane Control',
        beforeScore: 28,
        afterScore: 96,
        improvementNote: '1 dashboard',
      },
    ],
  },
  {
    id: 'security',
    label: 'Security & Uptime',
    methodologyNote:
      'Evaluated via continuous network health probes, MFA coverage checks, and local NVR retention integrity.',
    metrics: [
      {
        metricName: 'Phishing-Resistant MFA Coverage',
        unit: '% Protected Accounts',
        beforeScore: 35,
        afterScore: 100,
        improvementNote: 'FIDO2 enforced',
      },
      {
        metricName: 'Network VLAN Isolation Score',
        unit: '% Segmented Devices',
        beforeScore: 20,
        afterScore: 100,
        improvementNote: 'Zero flat LAN',
      },
      {
        metricName: 'Controller Offline Resilience',
        unit: '% Rules Active w/o ISP',
        beforeScore: 15,
        afterScore: 99,
        improvementNote: 'Edge execution',
      },
    ],
  },
];

export interface DeploymentPhaseTab {
  id: string;
  label: string;
  duration: string;
  summary: string;
  deliverableSpec: string;
}

export const DEPLOYMENT_PHASES: DeploymentPhaseTab[] = [
  {
    id: 'audit',
    label: '01. Discovery & Audit',
    duration: 'Days 1 – 3',
    summary:
      'On-site RF spectrum survey or remote architectural review of floorplans, ISP handoffs, and existing hardware.',
    deliverableSpec: `{
  "phase": "01_discovery_audit",
  "scope": ["RF Heatmapping", "Electrical & Low-Voltage Check", "Threat Surface Review"],
  "delivery": "On-Site or Remote Architecture Session",
  "output": "Bill of Materials + VLAN Topology Blueprint"
}`,
  },
  {
    id: 'architecture',
    label: '02. System Design',
    duration: 'Days 4 – 8',
    summary:
      'Complete specification of network racks, SmartSet Hub Pro placement, lighting schedules, acoustics, and Zero-Trust policies.',
    deliverableSpec: `{
  "phase": "02_system_design",
  "vlans": ["VLAN_10_CORP", "VLAN_20_AV_MEDIA", "VLAN_30_SECURITY", "VLAN_40_IOT"],
  "hardware": ["SmartSet Hub Pro", "OmniCam 4K Matrix", "ClimateNode", "SecureAccess Biometrics"],
  "signoff": "Fixed-Scope Proposal & Timeline"
}`,
  },
  {
    id: 'integration',
    label: '03. Deployment & Tuning',
    duration: 'Weeks 2 – 4',
    summary:
      'Clean rack dressing, endpoint installation, acoustic room calibration, biometric enrollment, and scene programming.',
    deliverableSpec: `{
  "phase": "03_commissioning",
  "checklist": [
    "Rack & Patch Panel Certification",
    "Boardroom One-Touch AV Verification",
    "FIDO2 Security Key Enrollment",
    "ISP Failover & Offline Rule Simulation"
  ],
  "handover": "Walkthrough + Dedicated Admin Console"
}`,
  },
  {
    id: 'support',
    label: '04. Global Care & Telemetry',
    duration: '24/7 Ongoing',
    summary:
      'Proactive remote firmware patching, encrypted off-site configuration backups, and priority hardware replacement support.',
    deliverableSpec: `{
  "phase": "04_ongoing_care",
  "monitoring": "24/7 Proactive System Monitoring",
  "support_channels": ["+1 (604) 721-7497", "reza.moghaddas@smartsetsolutions.net"],
  "coverage": "Remote Global + Scheduled On-Site Visits"
}`,
  },
];

export const INTEGRATION_PLATFORMS = [
  { name: 'SmartSet Hub Pro', role: '200+ Device Edge Controller ($399)', phaseId: 'architecture' },
  { name: 'OmniCam 4K Matrix', role: 'AI Perimeter Surveillance ($249)', phaseId: 'architecture' },
  { name: 'ClimateNode', role: 'Adaptive Occupancy HVAC ($199)', phaseId: 'integration' },
  { name: 'SecureAccess Biometrics', role: 'Fingerprint & Dynamic PIN Lock ($299)', phaseId: 'audit' },
  { name: 'Matter & Thread', role: 'Local-First Smart Home Fabric', phaseId: 'integration' },
  { name: 'Lutron & DALI-2', role: 'Architectural Lighting & Shading', phaseId: 'integration' },
  { name: 'Dante & Dolby Atmos', role: 'Lossless Boardroom & Theater Audio', phaseId: 'integration' },
  { name: 'mmWave & HealthKit', role: 'Assisted Living & Circadian Telemetry', phaseId: 'support' },
];
