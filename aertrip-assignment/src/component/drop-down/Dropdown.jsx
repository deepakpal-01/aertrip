import React, { useState } from 'react';
import { 
  FormControl, 
  Select, 
  MenuItem, 
  Box,
  Typography,
  IconButton
} from '@mui/material';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import CloseIcon from '@mui/icons-material/Close';

import './dropdown.css';

const Dropdown = ({ 
  value, 
  onChange, 
  options, 
  placeholder = "Select option",
  className = "",
  preset = 'default',
  size = 'small',
  disabled = false,
  fullWidth = false,
  title = "",
  paperContent = null
}) => {
  const [open, setOpen] = useState(false);
  const isCircular = preset === 'circular';

  const handleClose = (event) => {
    event.stopPropagation();
    setOpen(false);
  };

  const handleChange = (e) => {
    setOpen(false);
    onChange?.(e);
  };

  const renderValue = (selected) => {
    if (!selected && selected !== 0) return placeholder;
    
    const option = options.find(opt => opt.value === selected);
    const content = (
      <Box sx={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Typography variant="body1" sx={{ fontSize: isCircular ? 14 : 13 }}>
          {option?.label || ""}
        </Typography>
        {option?.subLabel && (
          <Typography 
            variant="caption" 
            sx={{ 
              fontSize: 12, 
              color: isCircular ? 'inherit' : '#999',
              opacity: isCircular ? 0.7 : 1
            }}
          >
            {option.subLabel}
          </Typography>
        )}
      </Box>
    );

    return isCircular ? (
      <Box display="flex" alignItems="center" gap={0.5}>
        {content}
        <KeyboardArrowDownIcon sx={{ fontSize: 16 }} />
      </Box>
    ) : content;
  };

  return (
    <FormControl
      className={`dropdown ${isCircular ? 'dropdown--circular' : ''} ${className}`}
      disabled={disabled}
      fullWidth={fullWidth}
      size={size}
    >
      <Select
        value={value}
        onChange={handleChange}
        open={open}
        onClose={() => setOpen(false)}
        onOpen={() => setOpen(true)}
        displayEmpty
        variant={isCircular ? 'standard' : 'outlined'}
        IconComponent={isCircular ? () => null : undefined}
        className={isCircular ? 'dropdown-container--circular' : 'dropdown-container'}
        renderValue={renderValue}
        MenuProps={{
          PaperProps: {
            style: {
              maxHeight: 280,
              marginTop: 8,
              borderRadius: 8,
              boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
              border: '1px solid #e0e0e0',
              minWidth: 200,
            },
          },
          MenuListProps: {
            style: { padding: '8px 0' },
          },
        }}
      >
        {title && (
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '8px 16px',
              borderBottom: '1px solid #f0f0f0',
              position: 'sticky',
              top: 0,
              zIndex: 1,
              backgroundColor: '#fff'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <Typography variant="subtitle2" sx={{ fontWeight: 600, fontSize: 14, color: '#333' }}>
              {title}
            </Typography>
            <IconButton size="small" onClick={handleClose} sx={{ padding: '4px' }}>
              <CloseIcon sx={{ fontSize: 16 }} />
            </IconButton>
          </Box>
        )}
        
        {paperContent 
          ? (typeof paperContent === 'function' ? paperContent({ handleClose, setOpen }) : paperContent)
          : options.map((option) => (
              <MenuItem
                key={String(option.value)}
                value={option.value}
                className="dropdown-menu-item"
              >
                <Typography variant="body1" className="menu-item-label">{option.label}</Typography>
                {option.subLabel && (
                  <Typography variant="caption" className="menu-item-sublabel">
                    {option.subLabel}
                  </Typography>
                )}
              </MenuItem>
            ))}
      </Select>
    </FormControl>
  );
};

export default Dropdown;