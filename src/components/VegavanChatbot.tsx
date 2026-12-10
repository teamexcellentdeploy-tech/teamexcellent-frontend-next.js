"use client";

import { useEffect } from "react";

export default function VegavanChatbot() {
  useEffect(() => {
    let loaded = false;

    const loadChatbot = () => {
      if (loaded) return;
      loaded = true;

      if (
        document.querySelector(
          'script[data-user-id="6aae7de6daa6a657fc6cae9b"]'
        )
      ) {
        return;
      }

      const chatScript = document.createElement("script");
      chatScript.src = "https://vegavan-backend-mu.vercel.app/chatbot.js";
      chatScript.setAttribute("data-user-id", "6aae7de6daa6a657fc6cae9b");
      chatScript.async = true;
      document.body.appendChild(chatScript);

      const checkExist = setInterval(() => {
        const host = document.getElementById("ai-chatbot-root-container");
        if (host && host.shadowRoot) {
          clearInterval(checkExist);

          const launcher = host.shadowRoot.querySelector(".chatbot-launcher");
          if (launcher) {
            launcher.setAttribute("aria-label", "Open AI Chatbot");
          }

          const sendBtn = host.shadowRoot.getElementById("send-msg-btn");
          if (sendBtn && !sendBtn.getAttribute("aria-label")) {
            sendBtn.setAttribute("aria-label", "Send message");
          }

          const closeBtn = host.shadowRoot.querySelector(".close-btn, .chat-close-btn");
          if (closeBtn && !closeBtn.getAttribute("aria-label")) {
            closeBtn.setAttribute("aria-label", "Close chatbot");
          }

          const chatWindow = host.shadowRoot.querySelector(".chat-window");
          if (chatWindow) {
            const syncState = () => {
              if (chatWindow.classList.contains("open")) {
                host.classList.add("chat-open");
              } else {
                host.classList.remove("chat-open");
              }
            };

            const observer = new MutationObserver(syncState);
            observer.observe(chatWindow, {
              attributes: true,
              attributeFilter: ["class"],
            });
            syncState();
          }

          const style = document.createElement("style");
          style.textContent = `
            .chatbot-launcher {
              position: static !important;
              bottom: auto !important;
              right: auto !important;
            }
            .chat-window {
              right: 0 !important;
              left: auto !important;
              bottom: 90px !important;
              height: 600px !important;
              width: 400px !important;
            }
            @media (max-width: 768px) {
              .chat-window {
                position: fixed !important;
                top: 0 !important;
                left: 0 !important;
                right: 0 !important;
                bottom: 0 !important;
                width: 100% !important;
                height: 100% !important;
                border-radius: 0 !important;
                border: none !important;
                margin: 0 !important;
                padding: 0 !important;
                display: flex !important;
                flex-direction: column !important;
              }
              .chat-messages {
                flex: 1 !important;
                height: auto !important;
              }
              .prechat-form-overlay {
                position: absolute !important;
                top: 0 !important;
                left: 0 !important;
                right: 0 !important;
                bottom: 0 !important;
                width: 100% !important;
                height: 100% !important;
                border-radius: 0 !important;
                padding: 24px !important;
                box-sizing: border-box !important;
              }
            }
          `;
          host.shadowRoot.appendChild(style);
        }
      }, 150);

      setTimeout(() => clearInterval(checkExist), 20000);
    };

    const events = ["pointerdown", "scroll", "keydown", "touchstart"] as const;
    events.forEach((ev) =>
      window.addEventListener(ev, loadChatbot, { once: true, passive: true })
    );
    const fallbackTimer = setTimeout(loadChatbot, 8000);

    return () => {
      clearTimeout(fallbackTimer);
      events.forEach((ev) => window.removeEventListener(ev, loadChatbot));
    };
  }, []);

  return (
    <style jsx global>{`
      #ai-chatbot-root-container {
        position: fixed !important;
        right: 20px !important;
        left: auto !important;
        bottom: 100px !important;
        width: 60px !important;
        height: 60px !important;
        z-index: 999999 !important;
        transition: all 0.2s ease;
      }

      #ai-chatbot-root-container.chat-open {
        width: 400px !important;
        height: 700px !important;
        bottom: 100px !important;
        right: 20px !important;
        left: auto !important;
      }

      @media (max-width: 768px) {
        #ai-chatbot-root-container {
          right: 15px !important;
          left: auto !important;
          bottom: 95px !important;
          width: 60px !important;
          height: 60px !important;
        }

        #ai-chatbot-root-container.chat-open {
          position: fixed !important;
          top: 0 !important;
          left: 0 !important;
          right: 0 !important;
          bottom: 0 !important;
          width: 100% !important;
          height: 100% !important;
          margin: 0 !important;
          padding: 0 !important;
        }
      }
    `}</style>
  );
}
