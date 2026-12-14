import { it, expect } from 'vitest';
import {convertCurrency} from './convertCurrency';

it('formats 1999 cents as $19.99', ()=>{
    expect(convertCurrency(1999)).toBe('$19.99');
});

it('gives two decimal places',()=>{
    expect(convertCurrency(1090)).toBe('$10.90');
});