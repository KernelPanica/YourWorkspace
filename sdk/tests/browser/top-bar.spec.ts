import {expect, test} from '@playwright/test';

test('product switcher and hover profile can be operated with keyboard and touch-style clicks',async({page})=>{
  await page.goto('/iframe.html?id=basic-gui-product-navigation--account-bar&viewMode=story');
  const sites = page.locator('.appswitch-trigger'), profile=page.getByRole('button',{name:'Меню профиля'});
  await sites.focus();
  await sites.press('ArrowDown');
  await expect(page.locator('.appswitch-item')).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(sites).toBeFocused();
  await profile.hover();
  await expect(page.getByRole('link',{name:'Мой профиль'})).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("link",{name:"Мой профиль"})).toBeHidden();
  await expect(profile).toBeFocused();
  await sites.hover();
  await profile.hover();
  await profile.click();
  await profile.press('End');
  const logout=page.getByRole('button',{name:'Выйти'});
  await expect(logout).toBeFocused();
  await expect(logout.locator('..')).toHaveAttribute('method','post');
  await expect(logout.locator('..').locator('[name=csrf]')).toHaveValue('storybook-example');
  await page.keyboard.press('Escape');
  await expect(profile).toBeFocused();
  await expect(logout).toBeHidden();
});
