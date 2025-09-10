import { test, expect } from '@playwright/test';
import { Registro } from '../api/registro';
import testData from '../data/testData.json';
import { generarEmailAleatorio } from '../utils/generators';
import dotenv from 'dotenv';
dotenv.config();

test('TC_01 Regsitro exitoso de nuevo usuario', async ({ page }) => {
  await page.goto(process.env.URL_FRONTEND || 'http://localhost:3000');
  await page.locator('input[name="firstName"]').fill(testData.usuarioValido.firstName)
  await page.locator('input[name="lastName"]').fill(testData.usuarioValido.lastName)
  await page.locator('input[name="email"]').fill(generarEmailAleatorio(testData.usuarioValido.email))
  await page.locator('input[name="password"]').fill(testData.usuarioValido.password)
  await page.getByTestId('boton-registrarse').click()
  await expect(page.getByText('Registro exitoso!')).toBeVisible()
});

test('TC_02 Verificar que no se puede registrar con un email duplicado', async ({ page }) => {
  await page.goto(process.env.URL_FRONTEND || 'http://localhost:3000');
  await page.locator('input[name="firstName"]').fill(testData.usuarioValido.firstName)
  await page.locator('input[name="lastName"]').fill(testData.usuarioValido.lastName)
  await page.locator('input[name="email"]').fill(testData.usuarioInvalido.email)
  await page.locator('input[name="password"]').fill(testData.usuarioValido.password)
  await page.getByTestId('boton-registrarse').click()
  await expect(page.getByText('Email already in use')).toBeVisible()
});

test('TC_03 Verificar que se puede registrar un usuario por API', async ({ page, request }) => {
  const response = await Registro.crearUsuario(request, "francisco.lindo.2232@atenea.com", true, testData.usuarioValido.password, testData.usuarioValido.firstName, testData.usuarioValido.lastName);

  const respuestaBody = await response.json();
  const status = response.status();
  //con esto validamos que el status sea 201 o 204
  expect(status === 201 || status === 204).toBeTruthy();

  expect(respuestaBody).toHaveProperty('token');
  expect(typeof respuestaBody.token).toBe('string');
  expect(respuestaBody).toHaveProperty('user');
  expect(typeof respuestaBody.user).toBe('object');
  expect(respuestaBody.user).toEqual(expect.objectContaining({
    id: expect.any(String),
    firstName: testData.usuarioValido.firstName,
    lastName: testData.usuarioValido.lastName,
    email: respuestaBody.user.email,
  }));
});

test('TC_04 Verificar que no se puede registrar un usuario con un email duplicado por API', async ({ page, request }) => {
  const response = await Registro.crearUsuario(request, "francisco.lindo.2232@atenea.com", false, testData.usuarioValido.password, testData.usuarioValido.firstName, testData.usuarioValido.lastName);

  const respuestaBody = await response.json();
  const status = response.status();
  //con esto validamos que el status sea 201 o 204
  expect(status).toBe(409);

  //verificar la propiedad mensaje y su contenido
  expect(respuestaBody).toHaveProperty('message');
  expect(respuestaBody.message).toBe('Email already in use');
});