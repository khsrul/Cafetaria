import React, { useState } from 'react'
import { Col, Container, Row, Form, FormControl, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useRecoilState, useRecoilValue } from 'recoil';
import { panelShow } from '../../components/tools/store/Sidebar';
import Line from '../../components/chart/ChartLine'
import DataPesanan from '../../components/table/DataPesanan'
import DataPenjualan from '../../components/table/DataPenjualan';
import DCard from '../../components/card/DCard';
import { theme } from '../../components/tools/store/Theme';
import { getDataOrder, getDataSold, getInvoiceId } from '../../components/tools/store/Order';
import { getFilterChart } from '../../components/tools/store/Chart';
import { getInputSoldItem, getSoldItem } from '../../components/tools/store/MostSoldItem';
import { getMenuImageUrl, formatRupiah } from '../../components/tools/mockDb';

const Dashboard = () => {
  const [displayPanel] = useRecoilState(panelShow);
  const [currentTheme] = useRecoilState(theme);
  const getData = useRecoilValue(getDataOrder);
  const getSold = useRecoilValue(getDataSold);
  const [search, setSearch] = useState('');
  const [, setInvoice] = useRecoilState(getInvoiceId);
  const [getChartInput, setChartInput] = useRecoilState(getFilterChart);
  const [, setItemSold] = useRecoilState(getInputSoldItem);
  const getMostItemSold = useRecoilValue(getSoldItem);

  const isLight = currentTheme === 'light';
  const cardBg = isLight ? '#ffffff' : '#0f172a';
  const pageBg = isLight ? '#f8fafc' : '#020617';
  const textCls = isLight ? 'text-dark' : 'text-white';
  const mutedCls = isLight ? 'text-muted' : 'text-secondary';

  const handleSearch = (e) => {
    e.preventDefault();
    setInvoice(search);
    setSearch('');
  }

  return (
    <div style={{ backgroundColor: pageBg, minHeight: '100vh' }} className={displayPanel ? 'container-pages' : 'container-side'}>
      <Container fluid>
        <div className='header-page d-flex flex-wrap justify-content-between align-items-center gap-2'>
          <div>
            <h4 className={`mb-1 ${textCls}`}>Dashboard Admin</h4>
            <small className={mutedCls}>Ringkasan operasional, statistik penjualan, dan aktivitas kafe</small>
          </div>
          <div className='d-flex flex-wrap gap-2'>
            <Link to='/admin/meja' className='btn btn-outline-primary btn-sm rounded-pill px-3 fw-semibold'>
              <i className='fa-solid fa-chair me-1'></i>Manajemen Meja
            </Link>
            <Link to='/admin/rekap' className='btn btn-success btn-sm rounded-pill px-3 fw-semibold'>
              <i className='fa-solid fa-file-excel me-1'></i>Rekap &amp; Export Excel
            </Link>
          </div>
        </div>

        <Row className='g-3'>
          <Col md={4} xs={12}>
            <DCard newOrder={getData.length} itemSold={getSold.length} />
          </Col>
          <Col md={8} xs={12}>
            <div style={{ backgroundColor: cardBg }} className='card-page h-100'>
              <Row className='align-items-center mb-2'>
                <Col md={8} xs={6}>
                  <span style={{ fontSize: '15px', fontWeight: '700', letterSpacing: '0.3px' }} className={textCls}>
                    STATISTIK PENJUALAN ({getChartInput || 'HARI INI'})
                  </span>
                </Col>
                <Col md={4} xs={6}>
                  <Form.Select size="sm" onChange={(e) => setChartInput(e.target.value)}>
                    <option value="Hari ini">Hari ini</option>
                    <option value="Kemarin">Kemarin</option>
                    <option value="Minggu lalu">Minggu lalu</option>
                    <option value="Bulan lalu">Bulan lalu</option>
                  </Form.Select>
                </Col>
              </Row>
              <Line />
            </div>
          </Col>
        </Row>

        <Row className='g-3 mt-2'>
          <Col md={7} xs={12}>
            <div style={{ backgroundColor: cardBg }} className='card-page'>
              <Row className='align-items-center g-2'>
                <Col md={6} xs={12}>
                  <span style={{ fontSize: '15px', fontWeight: '700', letterSpacing: '0.3px' }} className={textCls}>
                    RIWAYAT PESANAN
                  </span>
                </Col>
                <Col md={6} xs={12}>
                  <div className='position-relative'>
                    <form onSubmit={handleSearch}>
                      <span><i style={{ fontSize: '16px' }} className="fa-solid fa-search search-icon"></i></span>
                      <FormControl
                        size="sm"
                        placeholder="Cari nomor struk..."
                        aria-label="Search"
                        style={{ paddingLeft: '36px' }}
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                      />
                      {search && (
                        <span style={{ cursor: 'pointer' }} onClick={() => setSearch('')}>
                          <i style={{ fontSize: '16px' }} className="fa-solid fa-xmark delete-icon"></i>
                        </span>
                      )}
                      <Button type='submit' hidden></Button>
                    </form>
                  </div>
                </Col>
              </Row>
              <DataPesanan />
            </div>
          </Col>

          <Col md={5} xs={12}>
            <div style={{ backgroundColor: cardBg }} className='card-page'>
              <Row className='align-items-center g-2 mb-2'>
                <Col md={6} xs={6}>
                  <span style={{ fontSize: '15px', fontWeight: '700', letterSpacing: '0.3px' }} className={textCls}>
                    MENU PALING LAKU
                  </span>
                </Col>
                <Col md={6} xs={6}>
                  <Form.Select size="sm" onChange={(e) => setItemSold(e.target.value)}>
                    <option value=''>Semua kategori</option>
                    <option value="Makanan">Makanan</option>
                    <option value="Minuman">Minuman</option>
                    <option value="Cemilan">Cemilan</option>
                  </Form.Select>
                </Col>
              </Row>
              {getMostItemSold.length === 0 ? (
                <div className='d-flex justify-content-center align-items-center py-5'>
                  <span className={mutedCls}>Tidak ada menu yang ditampilkan</span>
                </div>
              ) : (
                getMostItemSold.map(item => (
                  <DataPenjualan
                    key={item.id_struk}
                    itemImg={getMenuImageUrl(item.foto_menu)}
                    itemSell={item.nama_menu}
                    itemPrice={formatRupiah(item.harga)}
                    itemsold={`${item.jumlah} telah terjual`}
                    itemCategory={item.kategori}
                  />
                ))
              )}
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  )
}

export default Dashboard
