import { MenuIcons } from "./image-menu";
import {type typeKoleksiMenu } from "./interface";

export const DataMenu: typeKoleksiMenu[] = [
    {
        title: "Approval", 
        routeName: "approval",
        urlIcon: MenuIcons["sosial"],
        permission: 'view approval',
    },
    {
        title: "Admin Panel", 
        routeName: "admin-panel",
        urlIcon: MenuIcons["admin-panel"],
        permission: 'view admin-panel',
    },
    {
        title: "Identitas Sekolah", 
        routeName: "identitas-sekolah",
        urlIcon: MenuIcons["sekolah-indonesia"],
        permission: 'view identitas-sekolah',
    },
    {
        title: "Data Siswa", 
        routeName: "data-siswa",
        urlIcon: MenuIcons["data-siswa"],
        permission: 'view data-siswa',
    },
    
    {
        title: "Kalender Pendidikan", 
        routeName: "kaldik",
        urlIcon: MenuIcons["kalender-pendidikan"],
        permission: 'view kurikulum',
    },
    
    {
        title: "Kurikulum", 
        routeName: "kurikulum",
        urlIcon: MenuIcons["lg_hand_book"],
        permission: 'view bank-soal',
    },
    {
        title: "Program Pembelajaran", 
        routeName: "program-pembelajaran",
        urlIcon: MenuIcons["program-pembelajaran"],
        permission: 'view program-pembelajaran',
    },
    {
        title: "Modul Ajar", 
        routeName: "modul-ajar",
        urlIcon: MenuIcons["rpp"],
        permission: 'view modul-ajar',
    },
    {
        title: "Absensi Siswa", 
        routeName: "absensi-siswa",
        urlIcon: MenuIcons["absensi-siswa"],
        permission: 'view absensi-siswa',
    },
    
    {
        title: "Bank Soal", 
        routeName: "bank-soal",
        urlIcon: MenuIcons["banksoal"],
        permission: 'view bank-soal',
    },
    {
        title: "KBM Asesmen", 
        routeName: "kbm",
        urlIcon: MenuIcons["kbm"],
        permission: 'view kbm',
    },
    
    {
        title: "Remedial Pengayaan", 
        routeName: "remedial",
        urlIcon: MenuIcons["remedial-pengayaan"],
        permission: 'view kbm',
    },
    {
        title: "Pengolahan Raport", 
        routeName: "raport",
        urlIcon: MenuIcons["raport"],
        permission: 'view raport',
    },
    
    {
        title: "Program Literasi", 
        routeName: "program-literasi",
        urlIcon: MenuIcons["literasi"],
        permission: 'view program-literasi',
    },
    {
        title: "Arsip Surat", 
        routeName: "arsip-surat",
        urlIcon: MenuIcons["data_lemari"],
        permission: 'view arsip-surat',
    },
];