import type { FakerCore } from '../../core';
import { fakeHelpersArrayElement } from '../helpers/array-element';

/**
 * Returns a random localized city district, or other equivalent subdivision of a city for the locale's country such as a neighborhood, borough, ward, or bairro.
 * The returned district is not correlated with the result of `city()` or other location methods.
 *
 * @param fakerCore The FakerCore to use.
 *
 * @example
 * fakeLocationCityDistrict(fakerCore) // 'Downtown'
 * fakeLocationCityDistrict(fakerCorePT_BR) // 'Jardim das Flores'
 *
 * @since 11.0.0
 *
 * @experimental
 */
export function fakeLocationCityDistrict(fakerCore: FakerCore): string {
  return fakeHelpersArrayElement(
    fakerCore,
    fakerCore.locale.location.city_district
  );
}
