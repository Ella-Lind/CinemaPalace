export async function GET() {
    const response = await fetch(`${process.env.API_URL}/genres`);
    const result = await response.json();

    return result;
}