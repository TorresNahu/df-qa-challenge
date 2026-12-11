import type { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export interface NewUser {
  userName: string;
  title: string;
  fullName: string;
  email: string;
  nickName: string;
}

/** Users screen (/users): user list, Create user modal and the row menu. */
export class UsersPage extends BasePage {
  protected readonly path = '/users';

  readonly usersSearchInput: Locator;
  readonly usersCreateButton: Locator;
  readonly usersTable: Locator;
  /** Any row's menu button: unique once search() leaves a single row. */
  readonly usersRowMenuButton: Locator;
  readonly usersDeleteAction: Locator;
  // shortcut: confirmation step after "Delete user" not seen yet (never clicked on a real user); confirm the locator in the first debug run.
  readonly usersDeleteConfirmButton: Locator;

  readonly userModal: Locator;
  readonly userUsernameInput: Locator;
  readonly userTitleInput: Locator;
  readonly userFullNameInput: Locator;
  readonly userEmailInput: Locator;
  readonly userPhoneInput: Locator;
  readonly userNicknameInput: Locator;
  readonly userSubmitButton: Locator;
  readonly userCancelButton: Locator;

  constructor(page: Page) {
    super(page);
    this.usersSearchInput = page.getByTestId('users-page-search');
    this.usersCreateButton = page.getByTestId('users-page-create');
    this.usersTable = page.getByRole('grid');
    this.usersRowMenuButton = page.getByTestId(/^users-row-menu-/);
    this.usersDeleteAction = page.getByTestId('users-row-action-delete');
    this.usersDeleteConfirmButton = page.getByRole('dialog').getByRole('button', { name: /delete|confirm|yes/i });

    this.userModal = page.getByTestId('user-management-modal');
    this.userUsernameInput = page.getByTestId('user-management-field-username');
    this.userTitleInput = page.getByTestId('user-management-field-title');
    this.userFullNameInput = page.getByTestId('user-management-field-fullname');
    this.userEmailInput = page.getByTestId('user-management-field-email');
    this.userPhoneInput = page.getByTestId('user-management-field-phone');
    this.userNicknameInput = page.getByTestId('user-management-field-nickname');
    this.userSubmitButton = page.getByTestId('user-management-submit');
    this.userCancelButton = page.getByTestId('user-management-cancel');
  }

  /** Searches by full name or email (the search box does not match the Login ID). */
  async search(text: string) {
    await this.usersSearchInput.fill(text);
  }

  async createUser(user: NewUser) {
    await this.usersCreateButton.click();
    await this.userUsernameInput.fill(user.userName);
    await this.userTitleInput.fill(user.title);
    await this.userFullNameInput.fill(user.fullName);
    await this.userEmailInput.fill(user.email);
    await this.userNicknameInput.fill(user.nickName);
    await this.userSubmitButton.click();
  }

  /** Deletes the only row left after search(). */
  async deleteUser() {
    await this.usersRowMenuButton.click();
    await this.usersDeleteAction.click();
    await this.usersDeleteConfirmButton.click();
  }
}
