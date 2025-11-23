create database if not exists data_siswa_ujk;
use data_siswa_ujk;

create table siswa (
kode_siswa varchar(50) primary key,
nama_siswa varchar(255) not null,
alamat text not null,
tanggal_lahir date,
jurusan varchar(100) not null
);

show tables;


