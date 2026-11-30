import React, { useEffect } from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import { useRecoilState, useRecoilValue } from 'recoil';
import MenuCard from '../components/card/Menu';
import { getCategoryMenu, dataMenuUser } from '../components/tools/store/DataMenu';
import { getMenuImageUrl } from '../components/tools/mockDb';

const Cemilan = () => {
  const [category, setCategory] = useRecoilState(getCategoryMenu);
  const getAllMenu = useRecoilValue(dataMenuUser);

  useEffect(() => {
    setCategory('cemilan');
  }, [])

  return (
    <>
      <article className='page'>
        <Container>
          <Row>
            <Col md={12} xs={12}>
              <h4 className='title-page'>Cemilan</h4>
              <Row>
                {
                  getAllMenu.map((menu) => (
                    <Col md={4} xs={6} key={menu.id_menu} className="d-flex mb-3">
                      <div className='menu-list w-100 d-flex flex-column'>
                        <MenuCard
                          menu={menu}
                          category={menu.kategori}
                          img={getMenuImageUrl(menu.foto_menu)}
                          name={menu.nama_menu}
                          price={`Rp. ${menu.harga}`} />
                      </div>
                    </Col>
                  ))
                }
              </Row>
            </Col>
          </Row>
        </Container>
      </article>
    </>
  )
}

export default Cemilan
