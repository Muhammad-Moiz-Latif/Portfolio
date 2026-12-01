/** Which layer of the system each technology belongs to, for grouped stack lists. */
const LAYERS: [string, string[]][] = [
    ["Frontend", ["React", "Next.js", "TypeScript", "Redux Toolkit", "Zustand", "React Query", "React Router", "Tailwind CSS", "Framer Motion", "Radix UI", "Vite"]],
    ["Backend", ["Express", "REST APIs", "WebSockets", "Socket.io", "JWT", "Google OAuth", "BullMQ"]],
    ["Data", ["PostgreSQL", "Redis", "Drizzle ORM", "Prisma"]],
    ["Services", ["Stripe", "Cloudinary", "Cloudflare", "Resend", "Nodemailer"]],
    ["Delivery", ["Docker"]],
];

export type StackGroup = { layer: string; items: string[] };

export function groupStack(stack: string[]): StackGroup[] {
    const groups: StackGroup[] = LAYERS.map(([layer, known]) => ({
        layer,
        items: stack.filter((t) => known.includes(t)),
    })).filter((g) => g.items.length > 0);

    const placed = new Set(groups.flatMap((g) => g.items));
    const other = stack.filter((t) => !placed.has(t));
    if (other.length) groups.push({ layer: "Other", items: other });
    return groups;
}
