import { useState, useEffect } from 'react';
import {
  collection, onSnapshot, addDoc, updateDoc, deleteDoc, doc, setDoc
} from 'firebase/firestore';
import { db } from '../firebase';
import type { Project, Writing, OwnerData } from '../types';

// ── Projects ──────────────────────────────────────────────────────
export const useProjects = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onSnapshot(
      collection(db, 'projects'),
      (snap) => {
        const data = snap.docs.map(d => ({ ...d.data(), firestoreId: d.id } as Project));
        data.sort((a, b) => (a.id as number) - (b.id as number));
        setProjects(data);
        setLoading(false);
      },
      (error) => {
        console.error("Error fetching projects:", error);
        setLoading(false);
      }
    );
    return unsub;
  }, []);

  const addProject = (p: Omit<Project, 'firestoreId'>) => addDoc(collection(db, 'projects'), p);
  const updateProject = (firestoreId: string, p: Partial<Project>) =>
    updateDoc(doc(db, 'projects', firestoreId), p as Record<string, unknown>);
  const deleteProject = (firestoreId: string) => deleteDoc(doc(db, 'projects', firestoreId));

  return { projects, loading, addProject, updateProject, deleteProject };
};

// ── Writings ──────────────────────────────────────────────────────
export const useWritings = () => {
  const [writings, setWritings] = useState<Writing[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onSnapshot(
      collection(db, 'writings'),
      (snap) => {
        const data = snap.docs.map(d => ({ ...d.data(), firestoreId: d.id } as Writing));
        data.sort((a, b) => (a.id as number) - (b.id as number));
        setWritings(data);
        setLoading(false);
      },
      (error) => {
        console.error("Error fetching writings:", error);
        setLoading(false);
      }
    );
    return unsub;
  }, []);

  const addWriting = (w: Omit<Writing, 'firestoreId'>) => addDoc(collection(db, 'writings'), w);
  const updateWriting = (firestoreId: string, w: Partial<Writing>) =>
    updateDoc(doc(db, 'writings', firestoreId), w as Record<string, unknown>);
  const deleteWriting = (firestoreId: string) => deleteDoc(doc(db, 'writings', firestoreId));

  return { writings, loading, addWriting, updateWriting, deleteWriting };
};

// ── Owner Profile ─────────────────────────────────────────────────
export const useOwner = () => {
  const [owner, setOwner] = useState<OwnerData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onSnapshot(
      doc(db, 'config', 'owner'),
      (snap) => {
        if (snap.exists()) setOwner(snap.data() as OwnerData);
        setLoading(false);
      },
      (error) => {
        console.error("Error fetching owner:", error);
        setLoading(false);
      }
    );
    return unsub;
  }, []);

  const updateOwner = (data: Partial<OwnerData>) =>
    setDoc(doc(db, 'config', 'owner'), data, { merge: true });

  return { owner, loading, updateOwner };
};
