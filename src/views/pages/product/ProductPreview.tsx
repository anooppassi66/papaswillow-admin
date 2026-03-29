import React, { useState } from 'react';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/system';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
 
import LogoSection from 'layout/MainLayout/LogoSection';
 
import html2canvas from 'html2canvas';


const ProductButton = styled(Button)(() => ({
  '.logo': {
    'img': { height: '60px !important' }
  },
  ':hover': {
    '.productpreview': {
      display: 'flex',
      marginTop: '10px', color: 'red', position: 'absolute', background: '#000',
      width: '220px',
      // height:'150px', width:'110px',
      top: '50%',
      right: '-5px',
      transform: 'translate(100%, -38%)', zIndex: '9999',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '15px', borderRadius: '10px',
    }
  },
  '.productpreview': { display: 'none', background: '#000' }

}));

interface ProductPreviewProps {
  image: string;
  name: string,
  id : string,
}

const ProductPreview: React.FC<ProductPreviewProps> = ({ name,image ,id}) => {

  const handleDownload = () => {
    const qrCodeElement = document.getElementById('eproduct'+id);
    if (qrCodeElement) {
      html2canvas(qrCodeElement).then(canvas => {
        const link = document.createElement('a');
        link.href = canvas.toDataURL('image/png');
        link.download = `${name}.png`;
        link.click();
      });
    }
  };



  return (
    <Stack>

      <ProductButton style={{ background: '#3cd2a5', padding: '10px 10px', marginTop: '5px', whiteSpace: 'nowrap', cursor: 'pointer', position: 'relative' }} >
        <Typography sx={{ fontSize: '14px', fontWeight: '600', color: '#000' }}>preview</Typography>
        <Stack id={`eproduct${id}`} className='productpreview' style={{}}>
          <Stack className='logo'>
            <LogoSection />
          </Stack>
          <Stack sx={{ alignItems: 'center' }}>
            <img src={image} height="200px" width="160px" />
            <Typography sx={{ fontSize: '16px', paddingTop:'10px', color: '#ffb001', fontWeight: '900', wordBreak: 'break-all', whiteSpace: 'break-spaces' }}>{name}	</Typography>
          </Stack>
          <Button onClick={handleDownload} sx={{
            background: '#3cd2a5', color: '#000', padding: '2px 10px', marginTop: '5px', whiteSpace: 'nowrap', cursor: 'pointer', fontSize: '14px',
            fontWeight: '600',
            ':hover': {
              background: '#3cd2a5', color: '#000',
            }
          }}>Download</Button>
        </Stack>

      </ProductButton>


    </Stack>
  );
};

export default ProductPreview;