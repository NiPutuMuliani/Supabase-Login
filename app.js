const supabase = window.supabase.createClient(
    "https://zaixqxwkiexzehhcqhmn.supabase.co/rest/v1/L",
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InphaXhxeHdraWV4emVoaGNxaG1uIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODAxMzE0MTAsImV4cCI6MjA5NTcwNzQxMH0.AkWB_jKRK3EDpW6t_SP76is3I9RvhKkx0gLLTpbsJ9I"
);

// SIGN UP
async function signup() {

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const { data, error } =
        await supabase.auth.signUp({
            email,
            password
        });

    if (error) {
        alert("Error: " + error.message);
        console.log(error);
        return;
    }

    alert("Sign Up Berhasil!");
    console.log(data);
}

// LOGIN
async function login() {

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const { data, error } =
        await supabase.auth.signInWithPassword({
            email,
            password
        });

    if (error) {
        alert("Error: " + error.message);
        console.log(error);
        return;
    }

    alert("Login Berhasil!");
    console.log(data);
}

// LOGIN GOOGLE (OAuth)
async function loginGoogle() {

    const { error } =
        await supabase.auth.signInWithOAuth({
            provider: "google"
        });

    if (error) {
        alert(error.message);
    }
}

// LOGOUT
async function logout() {

    const { error } = await supabase.auth.signOut();

    if (error) {
        alert(error.message);
        return;
    }

    alert("Logout Berhasil");
}