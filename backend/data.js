// Static reference data: simulated protected assets across platforms/sectors.

const ASSETS = [
  { id: 'a1', hostname: 'BANK-DC01', platform: 'windows', role: 'Domain Controller', sector: 'Banking', criticality: 'critical', ip: '10.12.0.10' },
  { id: 'a2', hostname: 'BANK-WKS-14', platform: 'windows', role: 'Teller Workstation', sector: 'Banking', criticality: 'medium', ip: '10.12.4.14' },
  { id: 'a3', hostname: 'HOSP-EHR-02', platform: 'windows', role: 'EHR Application Server', sector: 'Healthcare', criticality: 'critical', ip: '10.20.1.2' },
  { id: 'a4', hostname: 'hosp-linux-db01', platform: 'linux', role: 'Patient Records DB', sector: 'Healthcare', criticality: 'critical', ip: '10.20.2.7' },
  { id: 'a5', hostname: 'gov-fileserver', platform: 'linux', role: 'File Server', sector: 'Government', criticality: 'high', ip: '10.30.0.5' },
  { id: 'a6', hostname: 'gov-webapp01', platform: 'linux', role: 'Public Web App', sector: 'Government', criticality: 'high', ip: '10.30.1.9' },
  { id: 'a7', hostname: 'srv-prod-api03', platform: 'server', role: 'Production API Server', sector: 'Enterprise', criticality: 'high', ip: '10.40.3.3' },
  { id: 'a8', hostname: 'srv-vmhost-02', platform: 'server', role: 'Virtualization Host', sector: 'Enterprise', criticality: 'high', ip: '10.40.0.2' },
  { id: 'a9', hostname: 'aws-prod-s3gw', platform: 'cloud', role: 'AWS Storage Gateway', sector: 'Enterprise', criticality: 'medium', ip: '34.228.11.5' },
  { id: 'a10', hostname: 'azure-vm-finance01', platform: 'cloud', role: 'Azure Finance VM', sector: 'Banking', criticality: 'high', ip: '20.112.4.18' },
  { id: 'a11', hostname: 'BANK-WKS-27', platform: 'windows', role: 'Loan Officer Workstation', sector: 'Banking', criticality: 'medium', ip: '10.12.4.27' },
  { id: 'a12', hostname: 'hosp-linux-web01', platform: 'linux', role: 'Patient Portal Web Server', sector: 'Healthcare', criticality: 'high', ip: '10.20.3.1' },
];

const USERS = [
  'j.martinez', 'a.chen', 'r.okafor', 's.patel', 'l.ivanova', 'service-backup',
  'm.nguyen', 'admin', 'k.schmidt', 'd.osei',
];

const EXTERNAL_IPS_BENIGN = ['142.250.72.14', '151.101.1.69', '104.16.85.20', '13.107.42.14'];
const EXTERNAL_IPS_SUSPICIOUS = ['185.220.101.47', '45.155.205.233', '194.26.29.156', '91.242.217.100'];
const COUNTRIES_SUSPICIOUS = ['RU', 'KP', 'IR', 'XX'];

module.exports = { ASSETS, USERS, EXTERNAL_IPS_BENIGN, EXTERNAL_IPS_SUSPICIOUS, COUNTRIES_SUSPICIOUS };
