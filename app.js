const btn = document.getElementById("fetchBtn");
const statusEl = document.getElementById("status");
const card = document.getElementById("card");

const genderEl = document.getElementById("gender");
const natEl = document.getElementById("nat");

const avatar = document.getElementById("avatar");
const fullName = document.getElementById("fullName");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const locationEl = document.getElementById("location");
const nationality = document.getElementById("nationality");

function setStatus(msg){ statusEl.textContent = msg ?? ""; }

function buildUrl(){
  const base = "https://randomuser.me/api/";
  const params = new URLSearchParams({ results: "1" });

  const g = genderEl.value.trim();
  const n = natEl.value.trim();

  if (g) params.set("gender", g);
  if (n) params.set("nat", n);

  return `${base}?${params.toString()}`;
}

async function fetchUser(){
  try{
    setStatus("Loading information...");
    card.classList.add("hidden");

    const url = buildUrl();
    const res = await fetch(url);
    if(!res.ok) throw new Error("HTTP " + res.status);
    const data = await res.json();
    const user = data.results?.[0];
    if(!user) throw new Error("No user found!");

    avatar.src = user.picture?.large || "";
    fullName.textContent = `${user.name?.first ?? ""} ${user.name?.last ?? ""}`.trim();
    email.textContent = user.email || "—";
    phone.textContent = user.phone || "—";

    const city = user.location?.city ?? "";
    const state = user.location?.state ?? "";
    const country = user.location?.country ?? "";
    locationEl.textContent = [city, state, country].filter(Boolean).join(", ");

    nationality.textContent = user.nat || "—";

    card.classList.remove("hidden");
    setStatus("");
  }catch(err){
    console.error(err);
    setStatus("Failed to get user. Please try again.");
  }
}

btn.addEventListener("click", fetchUser);
genderEl.addEventListener("change", fetchUser);
natEl.addEventListener("change", fetchUser);
window.addEventListener("DOMContentLoaded", fetchUser);
