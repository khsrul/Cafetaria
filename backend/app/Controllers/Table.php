<?php

namespace App\Controllers;

use CodeIgniter\RESTful\ResourceController;
use CodeIgniter\API\ResponseTrait;
use \App\Models\TableModel;

class Table extends ResourceController
{
    use ResponseTrait;

    public function index()
    {
        $model = new TableModel();
        $rows = $model->tables_data();
        $mapped = array_map(function ($r) {
            return [
                'id_meja'   => $r['table_id'],
                'nama_meja' => $r['table_name'],
                'kapasitas' => isset($r['capacity']) ? (int) $r['capacity'] : 4,
                'area'      => $r['area'] ?? 'Indoor',
                'status'    => $r['status'] ?? 'Tersedia',
            ];
        }, $rows);
        return $this->respond($mapped);
    }

    public function create()
    {
        $model = new TableModel();
        $namaMeja = $this->request->getVar('nama_meja') ?? $this->request->getVar('table_name');
        $data = [
            'table_name' => $namaMeja,
            'capacity'   => $this->request->getVar('kapasitas') ?? 4,
            'area'       => $this->request->getVar('area') ?? 'Indoor',
            'status'     => $this->request->getVar('status') ?? 'Tersedia',
        ];

        if ($model->get_table_name($namaMeja)) {
            return $this->failResourceExists('Data meja sudah ada');
        } elseif ($model->insert_table($data) == false) {
            return $this->fail($model->errors());
        } else {
            return $this->respondCreated(['message' => 'Data meja berhasil ditambahkan']);
        }
    }

    public function update($id = null)
    {
        $model = new TableModel();
        $raw = $this->request->getJSON(true) ?? $this->request->getRawInput();
        $data = [];
        if (isset($raw['nama_meja'])) $data['table_name'] = $raw['nama_meja'];
        if (isset($raw['table_name'])) $data['table_name'] = $raw['table_name'];
        if (isset($raw['kapasitas'])) $data['capacity'] = (int) $raw['kapasitas'];
        if (isset($raw['area'])) $data['area'] = $raw['area'];
        if (isset($raw['status'])) $data['status'] = $raw['status'];

        if (empty($data)) {
            return $this->fail('Tidak ada data yang diperbarui');
        }
        $model->update_table($id, $data);
        return $this->respond(['message' => 'Data meja berhasil diperbarui']);
    }

    public function delete($id = null)
    {
        $model = new TableModel();
        $model->delete_table($id);
        return $this->respondDeleted(['message' => 'Data meja berhasil dihapus']);
    }
}
