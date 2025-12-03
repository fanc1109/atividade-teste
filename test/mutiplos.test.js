import { expect } from "chai";
import multiplos from '../multiplos.js';
describe('funcão multiplo de 3',()=>{
    it('deve retornar true quando for multiplo de 3',()=>{
        // utilizando o chai
        expect(multiplos(6)).to.be.true;
        expect(multiplos(30)).to.be.true;
        expect(multiplos(90)).to.be.true;
    });
    it('deve retornar false quando não for multiplo de 3',()=>{
        // utilizando o chai
        expect(multiplos(17)).to.be.false;
        expect(multiplos(10)).to.be.false;
        expect(multiplos(11)).to.be.false;
    });
});