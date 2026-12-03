export function compareSlidePaths(a: string, b: string): number {
    const aParts = a.split("/");
    const bParts = b.split("/");

    for (let i = 0; i < Math.min(aParts.length, bParts.length); i++) {
        const order = aParts[i].localeCompare(bParts[i]);
        if (order !== 0) return order;
    }

    return aParts.length - bParts.length;
}
