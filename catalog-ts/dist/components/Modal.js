export class ProductModal {
    root;
    constructor(rootSelector) {
        this.root = document.querySelector(rootSelector);
    }
    open(product) {
        const overlay = document.createElement("div");
        overlay.className = "modal-overlay";
        const specsHtml = Object.entries(product.specs)
            .map(([key, value]) => `<tr><td>${key}</td><td>${value}</td></tr>`)
            .join("");
        overlay.innerHTML = `
      <div class="modal-window">
        <button class="modal-close">&times;</button>
        <h2>${product.title}</h2>
        <p>${product.description}</p>
        <table class="specs-table">
          ${specsHtml}
        </table>
        <p><strong>Цена: ${product.price.toLocaleString("ru-RU")} ₽</strong></p>
      </div>
    `;
        this.root.appendChild(overlay);
        document.body.style.overflow = "hidden";
        const close = () => {
            overlay.remove();
            document.body.style.overflow = "";
        };
        overlay.querySelector(".modal-close")?.addEventListener("click", close);
        overlay.addEventListener("click", (e) => {
            if (e.target === overlay)
                close();
        });
        document.addEventListener("keydown", function escHandler(e) {
            if (e.key === "Escape") {
                close();
                document.removeEventListener("keydown", escHandler);
            }
        });
    }
}
