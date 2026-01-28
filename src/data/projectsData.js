import alihsan from '../assets/alihsan.svg';
import evobee from '../assets/evobee.webp';

export const projects = [
    {
        id: 1,
        title: "Al Ihsan Charity Association",
        category: "Non-Profit / Charity Platform",
        description: "A large-scale charity platform developed for a UAE-based non-profit organization, enabling online donations, campaign management, and content publishing for humanitarian programs.",
        tech: ["Laravel (PHP)", "MySQL", "REST APIs", "HTML/CSS", "AJAX"],
        image: alihsan,
        link: "https://alihsan.ae/"
    },
    {
        id: 2,
        title: "Evobee",
        category: "Hyperlocal SuperApp / Marketplace",
        description: "A hyperlocal platform connecting local businesses with nearby customers, enabling service discovery, order placement, and real-time business order management.",
        tech: ["CodeIgniter (PHP)", "MySQL", "Tailwind CSS", "AJAX", "jQuery", "REST APIs"],
        image: evobee,
        link: "https://www.evobee.com/"
    },
    {
        id: 3,
        title: "Cash Car Pro",
        category: "Automotive Buy / Sell / Consignment",
        description: "An automotive trading platform enabling users to sell cars, receive instant valuations, browse used vehicles, and use consignment selling services.",
        tech: ["PHP", "MySQL", "HTML/CSS", "AJAX", "jQuery"],
        image: "https://images.unsplash.com/photo-1550355291-bbee04a92027?q=80&w=1471&auto=format&fit=crop",
        link: "https://cashcarpro.ae/"
    },
    {
        id: 4,
        title: "PRASIDO",
        category: "SaaS / GovTech Platform",
        description: "A multi-tenant complaint and issue resolution platform designed for government bodies. Features a robust SLA engine, configurable workflow automation, role-based access control, and strict tenant isolation for SaaS & Whitelabel deployments.",
        tech: ["Laravel (PHP)", "MySQL", "REST APIs", "Job Queues", "Redis", "Multi-Tenancy"],
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1415&auto=format&fit=crop",
        link: "#"
    }
];
