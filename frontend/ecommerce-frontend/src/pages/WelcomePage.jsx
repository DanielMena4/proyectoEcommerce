import Welcome from "../Welcom";

export default function WelcomePage({ username, onLogout }) {
  return <Welcome username={username} onLogout={onLogout} />;
}
