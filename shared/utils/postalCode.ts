import { z } from 'zod';

export const postalCodeSchema = z
  .string()
  .trim()
  .min(1, 'Poštanski broj je obavezan')
  .regex(
    /^(10\d{3}|[2-4]\d{4}|5[0-3]\d{3})$/,
    'Unesite ispravan hrvatski poštanski broj (5 znamenki)',
  );
