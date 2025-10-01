"use client";
import { useEffect } from "react";
import Image from "next/image";

export default function Home() {
  useEffect(() => {
    const script = document.createElement("script");
    script.type = "module";
    script.defer = true;
    script.innerHTML = `
import Chatbot from "https://cdn.n8nchatui.com/v1/embed.js";
  Chatbot.init({
    "n8nChatUrl": "https://vizon8n.app.n8n.cloud/webhook/0145c21c-9306-47cb-aae0-d7d0cdfff0e4",
    "metadata": {}, // Include any custom data to send with each message to your n8n workflow
    "theme": {
      "button": {
        "backgroundColor": "#232426",
        "right": 20,
        "bottom": 20,
        "size": 50,
        "iconColor": "#373434",
        "customIconSrc": "https://vubkqsonhwugfedbpems.supabase.co/storage/v1/object/public/dinaco-Ai/logo_nobg.svg",
        "customIconSize": 60,
        "customIconBorderRadius": 15,
        "autoWindowOpen": {
          "autoOpen": false,
          "openDelay": 2
        },
        "borderRadius": "circle"
      },
      "tooltip": {
        "showTooltip": true,
        "tooltipMessage": "Dina",
        "tooltipBackgroundColor": "#009caf",
        "tooltipTextColor": "#ffffff",
        "tooltipFontSize": 15
      },
      "chatWindow": {
        "borderRadiusStyle": "rounded",
        "avatarBorderRadius": 25,
        "messageBorderRadius": 6,
        "headerIconColor": "#ffffff",
        "showTitle": true,
        "title": "Dina",
        "titleTextColor": "#ffffff",
        "headerIconColor": "#ffffff",
        "titleAvatarSrc": "https://vubkqsonhwugfedbpems.supabase.co/storage/v1/object/public/dinaco-Ai/logo_nobg.svg",
        "avatarSize": 32,
        "welcomeMessage": "Olá! Eu sou a Dina, assistente virtual da Dinaco.",
        "errorMessage": "Please connect me to n8n first",
        "backgroundColor": "#ffffff",
        "height": 600,
        "width": 400,
        "fontSize": 16,
        "starterPrompts": [
          "Who are you?",
          "What do you do?"
        ],
        "starterPromptFontSize": 15,
        "renderHTML": false,
        "clearChatOnReload": false,
        "showScrollbar": false,
        "botMessage": {
          "backgroundColor": "#009caf",
          "textColor": "#ffffff",
          "showAvatar": true,
          "avatarSrc": "https://www.svgrepo.com/show/334455/bot.svg",
          "showCopyToClipboardIcon": false
        },
        "userMessage": {
          "backgroundColor": "#fafafa",
          "textColor": "#050505",
          "showAvatar": true,
          "avatarSrc": "https://www.svgrepo.com/show/532363/user-alt-1.svg"
        },
        "textInput": {
          "placeholder": "Type your query",
          "backgroundColor": "#ffffff",
          "textColor": "#1c1d1f",
          "sendButtonColor": "#009caf",
          "maxChars": 50,
          "maxCharsWarningMessage": "You exceeded the characters limit. Please input less than 50 characters.",
          "autoFocus": false,
          "borderRadius": 6,
          "sendButtonBorderRadius": 50
        }
      }
    }
    });
    `;
    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <main
      style={{
        minHeight: "100vh",
        minWidth: "100vw",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <Image
        src="/dinaco.svg"
        alt="Background"
        fill
        style={{
          objectFit: "cover",
          zIndex: 0,
        }}
        priority
      />
    </main>
  );
}
