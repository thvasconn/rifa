import { db } from '../firebase/config';
import {
  collection,
  addDoc,
  getDocs,
  doc,
  updateDoc,
  query,
  where,
  getDoc,
  orderBy,
  limit
} from 'firebase/firestore';

export const rifaService = {
  // Criar nova rifa
  async criarRifa(rifaData) {
    try {
      const docRef = await addDoc(collection(db, 'rifas'), {
        ...rifaData,
        dataCriacao: new Date().toISOString(),
        ativa: true,
        sorteada: false,
        numerosSorteados: []
      });
      return { success: true, id: docRef.id };
    } catch (error) {
      console.error('Erro ao criar rifa:', error);
      return { success: false, error: error.message };
    }
  },

  // Buscar rifa ativa
  async buscarRifaAtiva() {
    try {
      const q = query(
        collection(db, 'rifas'),
        where('ativa', '==', true),
        where('sorteada', '==', false),
        orderBy('dataCriacao', 'desc'),
        limit(1)
      );
      const querySnapshot = await getDocs(q);

      if (querySnapshot.empty) {
        return { success: true, rifa: null };
      }

      const doc = querySnapshot.docs[0];
      return {
        success: true,
        rifa: { id: doc.id, ...doc.data() }
      };
    } catch (error) {
      console.error('Erro ao buscar rifa:', error);
      return { success: false, error: error.message };
    }
  },

  // Buscar compras de uma rifa
  async buscarComprasRifa(rifaId) {
    try {
      const q = query(
        collection(db, 'compras'),
        where('rifaId', '==', rifaId)
      );
      const querySnapshot = await getDocs(q);
      const compras = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      return { success: true, compras };
    } catch (error) {
      console.error('Erro ao buscar compras:', error);
      return { success: false, error: error.message };
    }
  },

  // Comprar número
  async comprarNumero(compraData) {
    try {
      const docRef = await addDoc(collection(db, 'compras'), {
        ...compraData,
        dataCompra: new Date().toISOString()
      });
      return { success: true, id: docRef.id };
    } catch (error) {
      console.error('Erro ao comprar número:', error);
      return { success: false, error: error.message };
    }
  },

  // Realizar sorteio
  async realizarSorteio(rifaId, numeroVencedor, vencedorInfo) {
    try {
      const rifaRef = doc(db, 'rifas', rifaId);
      await updateDoc(rifaRef, {
        sorteada: true,
        ativa: false,
        numeroVencedor,
        vencedor: vencedorInfo,
        dataSorteio: new Date().toISOString()
      });
      return { success: true };
    } catch (error) {
      console.error('Erro ao realizar sorteio:', error);
      return { success: false, error: error.message };
    }
  },

  // Buscar todas as rifas
  async buscarTodasRifas() {
    try {
      const q = query(collection(db, 'rifas'), orderBy('dataCriacao', 'desc'));
      const querySnapshot = await getDocs(q);
      const rifas = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      return { success: true, rifas };
    } catch (error) {
      console.error('Erro ao buscar rifas:', error);
      return { success: false, error: error.message };
    }
  }
};
