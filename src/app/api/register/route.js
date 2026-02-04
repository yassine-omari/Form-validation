// app/api/register/route.js

const savedUsers = [];

export async function POST(request) {
  const body = await request.json().catch(() => null);

  // 1) Body must be valid JSON
  if (!body) {
    return new Response(JSON.stringify({ error: "Invalid request body." }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  const { username, email } = body;

  // 2) Validate username
  if (typeof username !== "string" || username.trim().length < 3) {
    return new Response(
      JSON.stringify({ error: "Username must be at least 3 characters long." }),
      {
        status: 400,
        headers: { "Content-Type": "application/json" },
      }
    );
  }

  // 3) Validate email
  const emailRegex = /\S+@\S+\.\S+/;
  if (typeof email !== "string" || !emailRegex.test(email.trim())) {
    return new Response(
      JSON.stringify({ error: "Please enter a valid email address." }),
      {
        status: 400,
        headers: { "Content-Type": "application/json" },
      }
    );
  }

  // 4) Normalize + check conflict (409)
  const normalizedEmail = email.trim().toLowerCase();

  if (savedUsers.find((user) => user.email === normalizedEmail)) {
    return new Response(JSON.stringify({ error: "Email is already registered." }), {
      status: 409,
      headers: { "Content-Type": "application/json" },
    });
  }

  // 5) Fake save (later replace with real DB)
  savedUsers.push({ username: username.trim(), email: normalizedEmail });

  // 6) Success
  return new Response(JSON.stringify({ message: "User registered successfully!" }), {
    status: 201,
    headers: { "Content-Type": "application/json" },
  });
}
