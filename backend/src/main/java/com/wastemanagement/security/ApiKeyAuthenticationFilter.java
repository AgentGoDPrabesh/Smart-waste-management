package com.wastemanagement.security;

import com.wastemanagement.entity.IotDevice;
import com.wastemanagement.repository.IotDeviceRepository;
import javax.servlet.FilterChain;
import javax.servlet.ServletException;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.time.LocalDateTime;
import java.util.Collections;

@Component
public class ApiKeyAuthenticationFilter extends OncePerRequestFilter {
    @Autowired
    private IotDeviceRepository iotDeviceRepository;
    
    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain chain)
            throws ServletException, IOException {
        String apiKey = request.getHeader("X-API-Key");
        
        if (apiKey != null && request.getRequestURI().startsWith("/api/iot/")) {
            IotDevice device = iotDeviceRepository.findByApiKey(apiKey).orElse(null);
            
            if (device != null && device.getStatus() == IotDevice.DeviceStatus.ACTIVE) {
                device.setLastSeen(LocalDateTime.now());
                iotDeviceRepository.save(device);
                
                UsernamePasswordAuthenticationToken authToken = new UsernamePasswordAuthenticationToken(
                        device.getDeviceId(), null, Collections.singletonList(new SimpleGrantedAuthority("ROLE_IOT_DEVICE")));
                SecurityContextHolder.getContext().setAuthentication(authToken);
            } else {
                response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
                return;
            }
        }
        
        chain.doFilter(request, response);
    }
}


