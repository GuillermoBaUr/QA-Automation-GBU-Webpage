import { Page, Locator, expect } from '@playwright/test';


/**
 * Title: PortfolioPage Class
 * Description: Page Object Model class containing locators and action methods for interacting with the main portfolio page.
 * Developer: BAUG1908
 **/
export class PortfolioPage {
  readonly page: Page;
  
  readonly View_projects_button : Locator;
  readonly projects_section: Locator;
  readonly project_cards: Locator;

  /**
   * Title: Constructor
   * Description: Initializes page object and sets up locators for key UI elements on the portfolio page.
   * Developer: BAUG1908
   **/
  constructor(page: Page) {
    this.page = page;

    this.View_projects_button = page.getByRole('link', { name: 'View Projects' });
    this.projects_section = page.locator('#projects');
    this.project_cards = page.locator('.project-card');

  }

  /**
   * Title: navigate_to_portfolio
   * Description: Navigates the browser tab directly to the main portfolio website URL.
   * Developer: BAUG1908
   **/
  async navigate_to_portfolio() {
    await this.page.goto('https://guillermobadillo.com/');
  }

  /**
   * Title: validate_view_project_button
   * Description: Asserts that the View Projects button is visible and contains the expected button text.
   * Developer: BAUG1908
   **/
  async validate_view_project_button(){
    await expect(this.View_projects_button).toBeVisible();
    await expect(this.View_projects_button).toHaveText('View Projects');
  }

  /**
   * Title: click_view_project_button
   * Description: Clicks the View Projects link and scrolls down to the projects section on the page.
   * Developer: BAUG1908
   **/
  async click_view_project_button() {
    await this.View_projects_button.click();
    await this.projects_section.scrollIntoViewIfNeeded();
  }

  /**
   * Title: validate_projects_in_url
   * Description: Verifies that the current browser address bar URL contains the projects anchor hash tag.
   * Developer: BAUG1908
   **/
  async validate_projects_in_url(){
    await expect(this.page).toHaveURL(/.*#projects/);
  }

  /**
   * Title: validate_projects_displayed
   * Description: Confirms that the projects container is visible and contains at least one project card item.
   * Developer: BAUG1908
   **/
  async validate_projects_displayed(){
    await expect(this.projects_section).toBeVisible();
    const count = await this.project_cards.count();
    expect(count).toBeGreaterThan(0);
  }
}