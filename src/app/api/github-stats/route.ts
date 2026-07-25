import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const USERNAME = "YashAditya1212";

export async function GET() {
  const token = process.env.GITHUB_TOKEN;

  try {
    // Star count across public repos — works without a token (public REST API).
    const reposRes = await fetch(
      `https://api.github.com/users/${USERNAME}/repos?per_page=100`,
      { next: { revalidate: 3600 } }
    );
    const repos = reposRes.ok ? await reposRes.json() : [];
    const totalStars = Array.isArray(repos)
      ? repos.reduce((sum: number, r: { stargazers_count?: number }) => sum + (r.stargazers_count || 0), 0)
      : 0;

    const userRes = await fetch(`https://api.github.com/users/${USERNAME}`, {
      next: { revalidate: 3600 },
    });
    const user = userRes.ok ? await userRes.json() : null;

    let totalContributions: number | null = null;

    // Total contributions (last 12 months) requires the GraphQL API, which
    // needs a token even for public data — that's a GitHub API limitation,
    // not something avoidable via REST.
    if (token) {
      const query = `
        query($login: String!) {
          user(login: $login) {
            contributionsCollection {
              contributionCalendar {
                totalContributions
              }
            }
          }
        }
      `;
      const ghRes = await fetch("https://api.github.com/graphql", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ query, variables: { login: USERNAME } }),
        next: { revalidate: 3600 },
      });
      if (ghRes.ok) {
        const json = await ghRes.json();
        totalContributions =
          json?.data?.user?.contributionsCollection?.contributionCalendar?.totalContributions ?? null;
      }
    }

    return NextResponse.json({
      stars: totalStars,
      repos: user?.public_repos ?? repos.length ?? 0,
      followers: user?.followers ?? 0,
      contributions: totalContributions,
    });
  } catch (err) {
    console.error("GitHub stats fetch failed:", err);
    return NextResponse.json(
      { stars: null, repos: null, followers: null, contributions: null },
      { status: 200 }
    );
  }
}
