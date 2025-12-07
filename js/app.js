document.addEventListener('DOMContentLoaded', () => {
    const model = new PortfolioModel();
    const view = new PortfolioView();
    const controller = new PortfolioController(model, view);
});
