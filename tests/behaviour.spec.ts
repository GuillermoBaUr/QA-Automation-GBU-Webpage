import { test, expect } from '@playwright/test';
import { PortfolioPage } from '../pages/PortfolioPage';

test('GPW-1_verify_view_projects_button_on_main_page', async ({ page }) => {
    
    const portfolio = new PortfolioPage(page);
    
    // 1.- Go to the portfolio main URL.
    await portfolio.navigate_to_portfolio();
    
    // 2.-Locate and verify the "View Projects" button in the hero section.
    await portfolio.validate_view_project_button();

    //3.-Click the "View Projects" button.
    await portfolio.click_view_project_button();

    //4.- Check the browser address bar URL.
    await portfolio.validate_projects_in_url();

    //5.- Verify the visibility of the projects section.
    await portfolio.validate_projects_displayed();
});
